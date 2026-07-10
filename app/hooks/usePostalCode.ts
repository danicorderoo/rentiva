/**
 * Hook que orquesta la consulta de código postal para un grupo de dirección.
 *
 * Observa el campo de CP del formulario; cuando tiene 5 dígitos consulta la API
 * (con debounce) y:
 *  - éxito  => guarda los datos en el store y autocompleta estado y municipio
 *             (demarcación territorial). Si solo hay una colonia, la selecciona.
 *  - inválido => limpia los campos dependientes y marca el CP como no encontrado.
 *
 * La ciudad de la API se usa de forma informativa (el modelo de datos no la
 * persiste); el municipio se mapea al campo `territorialUnit`.
 */

import { useEffect, useRef } from "react";
import { UseFormReturn } from "react-hook-form";
import { fetchPostalCode } from "~/service/postalCode";
import { usePostalCodeStore, usePostalCodeEntry } from "~/store/postalCodeStore";

interface UsePostalCodeOptions {
  form: UseFormReturn<any>;
  /** Clave única del grupo de dirección (p. ej. "data.address"). */
  groupKey: string;
  /** Campo del código postal. */
  zipFieldName: string;
  /** Campo de estado a autocompletar. */
  stateFieldName: string;
  /** Campo de municipio / demarcación territorial a autocompletar. */
  municipalityFieldName: string;
  /** Campo de colonia (se limpia/selecciona según el resultado). */
  neighborFieldName: string;
}

const DEBOUNCE_MS = 600;

export const usePostalCode = ({
  form,
  groupKey,
  zipFieldName,
  stateFieldName,
  municipalityFieldName,
  neighborFieldName,
}: UsePostalCodeOptions) => {
  const setEntry = usePostalCodeStore((state) => state.setEntry);
  const entry = usePostalCodeEntry(groupKey);

  const zip = form.watch(zipFieldName);
  // Último CP consultado, para no repetir consultas ni limpiar de más.
  const lastQueried = useRef<string | null>(null);

  useEffect(() => {
    const cp = String(zip ?? "").trim();

    // CP incompleto: volver a estado idle y limpiar dependientes una sola vez.
    if (!/^\d{5}$/.test(cp)) {
      if (lastQueried.current !== null) {
        lastQueried.current = null;
        setEntry(groupKey, { status: "idle" });
        form.setValue(stateFieldName, "");
        form.setValue(municipalityFieldName, "");
        form.setValue(neighborFieldName, "");
        form.trigger(zipFieldName);
      }
      return;
    }

    // Ya consultado: no repetir.
    if (cp === lastQueried.current) return;

    const timeout = setTimeout(async () => {
      lastQueried.current = cp;
      setEntry(groupKey, { status: "loading" });

      try {
        const data = await fetchPostalCode(cp);

        if (!data) {
          setEntry(groupKey, { status: "notFound" });
          form.setValue(stateFieldName, "");
          form.setValue(municipalityFieldName, "");
          form.setValue(neighborFieldName, "");
          form.trigger(zipFieldName);
          return;
        }

        setEntry(groupKey, { status: "success", data });

        form.setValue(stateFieldName, data.estado, {
          shouldValidate: true,
          shouldDirty: true,
        });
        form.setValue(municipalityFieldName, data.municipio, {
          shouldValidate: true,
          shouldDirty: true,
        });

        // Colonia: autoseleccionar si solo hay una; si la actual no está en
        // la lista del nuevo CP, limpiarla para forzar una nueva selección.
        const currentNeighbor = form.getValues(neighborFieldName);
        if (data.colonias.length === 1) {
          form.setValue(neighborFieldName, data.colonias[0], {
            shouldValidate: true,
            shouldDirty: true,
          });
        } else if (!data.colonias.includes(currentNeighbor)) {
          form.setValue(neighborFieldName, "", { shouldValidate: true });
        }

        form.trigger(zipFieldName);
      } catch {
        setEntry(groupKey, { status: "error" });
        form.trigger(zipFieldName);
      }
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zip, groupKey]);

  return entry;
};
