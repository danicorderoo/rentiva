/* eslint-disable @typescript-eslint/no-explicit-any */
// Utilidades para dar forma a las respuestas mock según el selection set
// realmente pedido por cada operación. Así los handlers pueden devolver
// objetos parciales y aquí se completa lo que falte (null / [] / recursión)
// y se inyecta __typename para que InMemoryCache normalice sin warnings.
import type {
  DocumentNode,
  FieldNode,
  FragmentDefinitionNode,
  OperationDefinitionNode,
  SelectionSetNode,
} from "graphql";
import { Kind } from "graphql";

type FragmentMap = Record<string, FragmentDefinitionNode>;

function getOperationDefinition(
  query: DocumentNode,
): OperationDefinitionNode | undefined {
  return query.definitions.find(
    (def): def is OperationDefinitionNode =>
      def.kind === Kind.OPERATION_DEFINITION,
  );
}

function getFragmentMap(query: DocumentNode): FragmentMap {
  const map: FragmentMap = {};
  for (const def of query.definitions) {
    if (def.kind === Kind.FRAGMENT_DEFINITION) {
      map[def.name.value] = def;
    }
  }
  return map;
}

/** Nombre del primer root field de la operación (p.ej. "getWorkspace"). */
export function getRootFieldName(query: DocumentNode): string {
  const op = getOperationDefinition(query);
  const firstField = op?.selectionSet.selections.find(
    (sel): sel is FieldNode => sel.kind === Kind.FIELD,
  );
  return firstField?.name.value ?? "result";
}

/** PascalCase plausible para __typename a partir del nombre del campo. */
function typenameFor(fieldName: string): string {
  return fieldName.charAt(0).toUpperCase() + fieldName.slice(1);
}

// Heurística para campos con sub-selección ausentes en los datos: los nombres
// en plural casi siempre son listas ("clients", "properties"); "address" y
// similares terminan en doble s y se tratan como objeto.
function looksLikeList(fieldName: string): boolean {
  return fieldName.endsWith("s") && !fieldName.endsWith("ss");
}

function fillObject(
  selectionSet: SelectionSetNode,
  value: Record<string, any> | null | undefined,
  fragments: FragmentMap,
  typeHint: string,
): Record<string, any> {
  const result: Record<string, any> = {};
  const source = value ?? {};

  const applySelections = (selections: SelectionSetNode["selections"]) => {
    for (const selection of selections) {
      if (selection.kind === Kind.FIELD) {
        const field = selection;
        const key = field.alias?.value ?? field.name.value;

        if (field.name.value === "__typename") {
          result[key] = source.__typename ?? typeHint;
          continue;
        }

        const raw = source[key];
        result[key] = fillField(field, raw, fragments);
      } else if (selection.kind === Kind.INLINE_FRAGMENT) {
        // Uniones/interfaces: aplicar el fragmento cuyo tipo coincida con el
        // __typename de los datos; si no hay, aplicar el primero y fijar el
        // __typename a su condición para que el fragmento "matchee".
        const condition = selection.typeCondition?.name.value;
        const matches =
          !condition || !source.__typename || source.__typename === condition;
        if (matches) {
          if (condition && !result.__typename) {
            result.__typename = source.__typename ?? condition;
          }
          applySelections(selection.selectionSet.selections);
        }
      } else if (selection.kind === Kind.FRAGMENT_SPREAD) {
        const fragment = fragments[selection.name.value];
        if (fragment) {
          applySelections(fragment.selectionSet.selections);
        }
      }
    }
  };

  applySelections(selectionSet.selections);

  if (result.__typename === undefined) {
    result.__typename = source.__typename ?? typeHint;
  }

  return result;
}

function fillField(field: FieldNode, raw: any, fragments: FragmentMap): any {
  const name = field.name.value;

  if (!field.selectionSet) {
    // Campo hoja: escalar tal cual, o null si el handler no lo dio.
    return raw === undefined ? null : raw;
  }

  if (Array.isArray(raw)) {
    return raw.map((item) =>
      item === null || item === undefined
        ? null
        : fillObject(field.selectionSet as SelectionSetNode, item, fragments, typenameFor(name)),
    );
  }

  if (raw === null) return null;

  if (raw === undefined) {
    // El handler no dio este campo: lista vacía si parece plural, null si no.
    return looksLikeList(name) ? [] : null;
  }

  if (typeof raw !== "object") {
    // El handler devolvió un escalar donde la query pide sub-selección:
    // respetar null como salida segura.
    return null;
  }

  return fillObject(
    field.selectionSet,
    raw as Record<string, any>,
    fragments,
    typenameFor(name),
  );
}

/**
 * Completa `data` (parcial, con la forma { rootField: valor }) para cubrir
 * exactamente el selection set de `query`.
 */
export function fillSelectionSet(
  query: DocumentNode,
  data: Record<string, any>,
): Record<string, any> {
  const op = getOperationDefinition(query);
  if (!op) return data;
  const fragments = getFragmentMap(query);
  const rootTypename = op.operation === "mutation" ? "Mutation" : "Query";
  return fillObject(op.selectionSet, data, fragments, rootTypename);
}
