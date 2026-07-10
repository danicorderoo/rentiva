import { TabsCustom, TabsNumberCustom } from "../clients/@types";
import { OperationType, PropertyType } from "~/api/property/types";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import {
  TransactionInput,
  TransactionStatus,
  Transaction,
} from "~/api/transactions/types";
import { UseFormReturn } from "react-hook-form";
import { createPostalCodeFields } from "~/utils/forms/addressFields";

export enum propertyEnum {
  APARTMENT = "Apartamento",
  HOUSE = "Casa",
  GARAGE = "Garaje",
  OFFICE = "Oficina",
  STORE = "Tienda",
  WAREHOUSE = "Almacén",
}

export const stepsControlValues = [
  { id: 1, label: "Step 1" },
  { id: 2, label: "Step 2" },
  { id: 3, label: "Step 3" },
];

export const breadcrumbItems = [
  { key: "step_2", label: "Tipo de inmueble", stepIndex: 1 },
  { key: "step_3", label: "Póliza Rentiva", stepIndex: 2 },
  { key: "step_4", label: "Propietario e inmueble", stepIndex: 3 },
];

export type GenerateStepsProps = {
  currentStep: number;
  setCurrentStep: (value: number) => void;
  selectedType: string;
  setSelectedType: (value: string) => void;
  selectedPlan: string;
  setSelectedPlan: (value: string) => void;
  selectedProperty: string;
  setSelectedProperty: (value: string) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  stepControl: number;
  setStepControl: (val: number) => void;
  form: UseFormReturn<TransactionInput>;
  handleBackClick: () => void;
  handleContinueClick: () => void;
  handleConfirmClose: () => void;
  handleRequestClose: () => void;
  handleCreateTransaction: () => void;
  createTransactionLoading?: boolean;
};

export type Step = {
  id: string;
  header: React.ReactNode;
  body: React.ReactNode;
  footer: React.ReactNode;
};

export type tabOperation =
  | "polizas-juridicas"
  | "tramites-rpp"
  | "contratos-inteligentes";

export const getUpdatedTabs = (transactionsList: Transaction[] | any[]) => {
  return [
    {
      key: "polizas-juridicas",
      title: "Pólizas jurídicas",
      number: transactionsList?.length || 0,
    },
    // Funciones de la segunda version
    // {
    //   key: "contratos-inteligentes",
    //   title: "Contratos inteligentes",
    //   number: counts["contratos-inteligentes"] || 0,
    // },
    // {
    //   key: "tramites-rpp",
    //   title: "Trámites RPP",
    //   number: counts["tramites-rpp"] || 0,
    // },
  ];
};

export const operationTabsConfig = {
  "polizas-juridicas": [
    { key: "all", title: "Todos" },
    { key: TransactionStatus.DRAFT, title: "Borradores" },
    { key: TransactionStatus.ACTIVE, title: "Activas" },
    { key: TransactionStatus.SIGNED, title: "Vigentes" },
    { key: TransactionStatus.RENEWAL_PENDING, title: "Por renovar" },
    { key: TransactionStatus.EXPIRED, title: "Cerradas" },
    { key: TransactionStatus.ARCHIVED, title: "Archivadas" },
  ],
  "contratos-inteligentes": [
    { key: "", title: "Todos" },
    { key: "activas", title: "Activas" },
    { key: "vigentes", title: "Vigentes" },
    { key: "cerradas", title: "Cerradas" },
    { key: "archivadas", title: "Archivadas" },
  ],
  "tramites-rpp": [
    { key: "all", title: "Todos" },
    { key: "activas", title: "Activas" },
    { key: "vigentes", title: "Vigentes" },
    { key: "cerradas", title: "Cerradas" },
    { key: "archivadas", title: "Archivadas" },
  ],
};

export type SelectableIconCardData = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

// Array de objetos con tipado
export const cardsData: SelectableIconCardData[] = [
  {
    id: OperationType.LEGAL_POLICIES,
    title: "Nueva póliza jurídica",
    description:
      "Protege a tus propietarios con la cobertura jurídica más completa del mercado.",
    icon: "material-symbols:shield-with-heart-rounded",
  },
  {
    id: OperationType.RPP_PROCEDURES,
    title: "Nuevo trámite RPP",
    description:
      "Cerciórate del estatus legal de la propiedad ante el Registro Público rápidamente.",
    icon: "material-symbols:description-rounded",
  },
];

export const cardsDataTypes: SelectableIconCardData[] = [
  {
    id: PropertyType.HOME,
    title: "Casa habitacional",
    description: "Uso residencial y vivienda familiar.",
    icon: "material-symbols:house-outline-rounded",
  },
  {
    id: PropertyType.LOCAL,
    title: "Local comercial",
    description: "Negocios con atención directa al público.",
    icon: "material-symbols:shopping-bag-outline",
  },
  {
    id: PropertyType.GARAGE,
    title: "Bodega",
    description: "Almacenamiento, centros de distribución e industria.",
    icon: "material-symbols:shopping-cart-outline-rounded",
  },
  {
    id: PropertyType.OFFICE,
    title: "Oficina",
    description: "Centros de trabajo y despachos profesionales.",
    icon: "material-symbols:card-travel-outline-rounded",
  },
];

export const cardsDataProperty: SelectableIconCardData[] = [
  {
    id: OwnerEntityEnum.CLIENT,
    title: "Persona física",
    description:
      "El propietario firma como particular utilizando su identificación oficial (INE/Pasaporte).",
    icon: "material-symbols:face",
  },
  {
    id: OwnerEntityEnum.COMPANY,
    title: "Persona moral",
    description:
      "La firma la realiza un representante legal con poder notarial y acta constitutiva.",
    icon: "material-symbols:account-balance-outline",
  },
];

export interface SelectableTextCardProps {
  id: string;
  title: string;
  subTitle: string;
  price: string;
  description: string;
  form: any[];
  fracment?: any;
  data: any[];
}

// Validaciones estándar para documentos / formularios mexicanos.
// Reutilizables en los formularios de trámites RPP.
export const MX_RULES = {
  folioReal: {
    required: "El folio real es requerido",
    pattern: {
      value: /^[A-Za-z0-9-]{4,15}$/,
      message: "Folio inválido (4 a 15 caracteres alfanuméricos)",
    },
  },
  cp: {
    required: "El código postal es requerido",
    pattern: {
      value: /^\d{5}$/,
      message: "El código postal debe tener 5 dígitos",
    },
  },
  nombre: {
    required: "El nombre es requerido",
    pattern: {
      value: /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s.'-]{3,100}$/,
      message: "Sólo letras y espacios (3 a 100 caracteres)",
    },
  },
  calleExterior: {
    required: "Calle y número exterior requeridos",
    maxLength: { value: 200, message: "Máximo 200 caracteres" },
    minLength: { value: 3, message: "Mínimo 3 caracteres" },
  },
  numeroInterior: {
    required: "Número interior requerido",
    maxLength: { value: 20, message: "Máximo 20 caracteres" },
  },
  texto: {
    required: "Campo requerido",
    maxLength: { value: 100, message: "Máximo 100 caracteres" },
    minLength: { value: 2, message: "Mínimo 2 caracteres" },
  },
  comentarios: {
    maxLength: { value: 500, message: "Máximo 500 caracteres" },
  },
  fileRequired: {
    required: "Documento requerido",
  },
};

// Extrae los nombres de los campos marcados como requeridos en una
// configuración de `OrForm` (soporta filas anidadas).
export const getRequiredFieldNames = (formConfig: any[]): string[] => {
  const names: string[] = [];
  formConfig.forEach((item) => {
    if (Array.isArray(item)) {
      item.forEach((field) => {
        if (field?.labeled?.required && field?.name) names.push(field.name);
      });
    } else if (item?.labeled?.required && item?.name) {
      names.push(item.name);
    }
  });
  return names;
};

// Aplica `variant: "bordered"` a cada input (estándar del sitio: fondo
// blanco + borde, ver `app/utils/forms/formFiador.ts`). Se omite `file`
// porque ese tipo no admite el prop.
const withBorderedInputs = (
  cards: SelectableTextCardProps[],
): SelectableTextCardProps[] =>
  cards.map((card) => ({
    ...card,
    form: card.form.map((item) => {
      const apply = (field: any) =>
        field &&
        typeof field === "object" &&
        field.type &&
        field.type !== "file"
          ? { variant: "bordered", ...field }
          : field;
      return Array.isArray(item) ? item.map(apply) : apply(item);
    }),
  }));

// Campos de dirección validados por código postal para los trámites RPP.
// Al escribir el CP se consulta la API y se autocompletan estado, demarcación
// territorial y las colonias disponibles. Los tres trámites comparten los
// mismos nombres de campo y solo se muestra uno a la vez, por lo que usan un
// único `groupKey`.
const tramiteRppAddress = createPostalCodeFields({
  groupKey: "tramiteRpp",
  zipFieldName: "codigoPostal",
  stateFieldName: "estadoInmueble",
  municipalityFieldName: "demarcacion",
  neighborFieldName: "colonia",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const cardsTramites: SelectableTextCardProps[] = withBorderedInputs([
  {
    id: "1",
    title: "Consulta de antecedentes registrales (Folio Real)",
    subTitle: "Tiempo estimado: 1 día",
    price: "MXN $950",
    description:
      "Revisa el historial jurídico y movimientos previos de cualquier propiedad de forma rápida y segura.",
    form: [
      {
        type: "text",
        name: "folio",
        placeholder: "Ingresa el número del folio real (Ej. 123456)",
        rules: MX_RULES.folioReal,
        labeled: {
          required: true,
          label: {
            title: "Número del folio real",
            color: "neutral1",
          },
        },
      },
      {
        type: "textarea",
        name: "comentarios",
        placeholder: "Ingresa tus comentarios de ser necesarios ...",
        rules: MX_RULES.comentarios,

        labeled: {
          required: false,
          label: {
            title: "Comentarios o aclaraciones",
            color: "neutral1",
          },
        },
      },
      {
        type: "file",
        name: "escrituras",
        label:
          "Copia de escrituras que contengan el folio real en PDF, JPEG, etc",
        labeled: {
          required: false,
          label: {
            title:
              "Copia de escrituras que contengan el folio real en PDF, JPEG, etc",
            color: "neutral1",
          },
          subtitle: {
            title:
              "Preferible anexar este documento para corroborar que sea el folio real que pones en el campo, ya que una vez investigado no se podrá editar o volver a capturar otro.",
          },
        },
      },
    ],
    data: [
      {
        icon: "material-symbols:description-outline-rounded",
        title: "Tipo de trámite",
        value: "Consulta de antecedentes registrales (Folio Real)",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Folio real",
        value: "123456",
      },
      {
        icon: "material-symbols:paid-outline-rounded",
        title: "Costo del trámite",
        value: "MXN $950",
      },
      {
        icon: "material-symbols:nest-clock-farsight-analog-outline-rounded",
        title: "Tiempo estimado de la entrega",
        value: "1 día hábil",
      },
      {
        icon: "material-symbols:attach-file-rounded",
        title: "Documento anexado",
        value: "Documento.pdf",
      },
    ],
  },
  {
    id: "2",
    title: "Búsqueda por nombre",
    subTitle: "Tiempo estimado: 20–25 días hábiles",
    price: "MXN $1,600",
    description:
      "Localiza propiedades registradas a nombre de una persona física o moral específica.",
    form: [
      {
        type: "text",
        name: "nombreCompleto",
        placeholder:
          "Ingresa el nombre completo (Ej. Marco Antonio Pérez Carreño)",
        rules: MX_RULES.nombre,
        labeled: {
          required: true,
          label: {
            title:
              "Nombre completo del propietario tal como aparece en la identificación oficial (INE, Pasaporte, etc.)",
            color: "neutral1",
          },
        },
      },
      {
        type: "textarea",
        name: "comentarios",
        placeholder: "Ingresa tus comentarios de ser necesarios ...",
        rules: MX_RULES.comentarios,
        labeled: {
          required: false,
          label: {
            title: "Comentarios o aclaraciones",
            color: "neutral1",
          },
        },
      },
      {
        type: "file",
        name: "identificacion",
        label: "Identificación oficial",
        rules: MX_RULES.fileRequired,
        labeled: {
          required: true,
          label: {
            title: "Identificación oficial",
            color: "neutral1",
          },
        },
      },
    ],
    data: [
      {
        icon: "material-symbols:description-outline-rounded",
        title: "Tipo de trámite",
        value: "Búsqueda por nombre",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Nombre completo",
        value: "Marco Antonio Pérez Carreño",
      },
      {
        icon: "material-symbols:paid-outline-rounded",
        title: "Costo del trámite",
        value: "MXN $1,600",
      },
      {
        icon: "material-symbols:nest-clock-farsight-analog-outline-rounded",
        title: "Tiempo estimado de la entrega",
        value: "20–25 días hábiles",
      },
      {
        icon: "material-symbols:attach-file-rounded",
        title: "Documento anexado",
        value: "Identificacion.pdf",
      },
    ],
  },
  {
    id: "3",
    title: "Búsqueda por domicilio",
    subTitle: "Tiempo estimado: 15–20 días hábiles",
    price: "MXN $1,600",
    description:
      "Identifica los datos registrales de un inmueble usando únicamente su dirección exacta.",
    form: [
      {
        type: "text",
        name: "calleExterior",
        placeholder: "Calle y número del inmueble",
        rules: MX_RULES.calleExterior,
        labeled: {
          required: true,
          label: {
            title: "Calle y número exterior",
            color: "neutral1",
          },
        },
      },
      [
        {
          type: "text",
          name: "numeroInterior",
          placeholder: "Número interior del inmueble",
          rules: MX_RULES.numeroInterior,
          labeled: {
            required: true,
            label: {
              title: "Número interior",
              color: "neutral1",
            },
          },
        },
        tramiteRppAddress.zip,
      ],
      [
        tramiteRppAddress.state,
        tramiteRppAddress.municipality,
        tramiteRppAddress.colonia,
      ],
      {
        type: "textarea",
        name: "comentarios",
        placeholder: "Ingresa tus comentarios de ser necesarios ...",
        rules: MX_RULES.comentarios,
        labeled: {
          required: false,
          label: {
            title: "Comentarios o aclaraciones",
            color: "neutral1",
          },
        },
      },
      {
        type: "file",
        name: "documentoRespaldo",
        label: "documento de respaldo (escritura o predial)",
        rules: MX_RULES.fileRequired,
        labeled: {
          required: true,
          label: {
            title: "documento de respaldo (escritura o predial)",
            color: "neutral1",
          },
        },
      },
    ],
    data: [
      {
        icon: "material-symbols:description-outline-rounded",
        title: "Tipo de trámite",
        value: "Búsqueda por domicilio",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Dirección completa",
        value: [
          "Calle y número exterior: Lorem ipsum",
          "Número interior: Lorem ipsum",
          "Código postal: Lorem ipsum",
          "Demarcación territorial: Lorem ipsum",
          "Colonia:  Lorem ipsum",
          "Estado:  Lorem ipsum",
        ],
      },
      {
        icon: "material-symbols:paid-outline-rounded",
        title: "Costo del trámite",
        value: "MXN $1,600",
      },
      {
        icon: "material-symbols:nest-clock-farsight-analog-outline-rounded",
        title: "Tiempo estimado de la entrega",
        value: "15–20 días hábiles",
      },
      {
        icon: "material-symbols:attach-file-rounded",
        title: "Documento anexado",
        value: "Documento_escrituras.PDF",
      },
    ],
  },
  {
    id: "4",
    title: "Certificado de libertad de gravamen (Ordinario)",
    subTitle: "Tiempo estimado: 7–10 días hábiles",
    price: "MXN $2,300",
    description:
      "Documento oficial que avala que una propiedad no tiene deudas ni problemas legales.",
    form: [
      {
        type: "text",
        name: "folio",
        placeholder: "Ingresa el número del folio real (Ej. 123456)",
        rules: MX_RULES.folioReal,
        labeled: {
          required: true,
          label: {
            title: "Número del folio real",
            color: "neutral1",
          },
        },
      },
      {
        type: "text",
        name: "nombrePropietario",
        placeholder:
          "Ingresa el nombre del propietario (Ej. 'Juan Pérez Martínez')",
        rules: MX_RULES.nombre,
        labeled: {
          required: true,
          label: {
            title: "Nombre del propietario",
            color: "neutral1",
          },
        },
      },
      {
        type: "text",
        name: "calleExterior",
        placeholder: "Calle y número del inmueble",
        rules: MX_RULES.calleExterior,
        labeled: {
          required: true,
          label: {
            title: "Calle y número exterior",
            color: "neutral1",
          },
        },
      },
      [
        {
          type: "text",
          name: "numeroInterior",
          placeholder: "Número interior del inmueble",
          rules: MX_RULES.numeroInterior,
          labeled: {
            required: true,
            label: {
              title: "Número interior",
              color: "neutral1",
            },
          },
        },
        tramiteRppAddress.zip,
      ],
      [
        tramiteRppAddress.state,
        tramiteRppAddress.municipality,
        tramiteRppAddress.colonia,
      ],
      {
        type: "textarea",
        name: "comentarios",
        placeholder: "Ingresa tus comentarios de ser necesarios ...",
        rules: MX_RULES.comentarios,
        labeled: {
          required: false,
          label: {
            title: "Comentarios o aclaraciones",
            color: "neutral1",
          },
        },
      },
      {
        type: "file",
        name: "escrituras",
        label: "Copia de las escrituras",
        labeled: {
          required: false,
          label: {
            title: "Copia de las escrituras",
            color: "neutral1",
          },
        },
      },
    ],
    data: [
      {
        icon: "material-symbols:description-outline-rounded",
        title: "Tipo de trámite",
        value: "Certificado de libertad de gravamen (Ordinario)",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Nombre completo",
        value: "Marco Antonio Pérez Carreño",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Número del folio real",
        value: "123456789",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Dirección completa",
        value: [
          "Calle y número exterior: Lorem ipsum",
          "Número interior: Lorem ipsum",
          "Código postal: Lorem ipsum",
          "Demarcación territorial: Lorem ipsum",
          "Colonia:  Lorem ipsum",
          "Estado:  Lorem ipsum",
        ],
      },
      {
        icon: "material-symbols:paid-outline-rounded",
        title: "Costo del trámite",
        value: "MXN $2,300",
      },
      {
        icon: "material-symbols:nest-clock-farsight-analog-outline-rounded",
        title: "Tiempo estimado de la entrega",
        value: "7–10 días hábiles",
      },
      {
        icon: "material-symbols:attach-file-rounded",
        title: "Documento anexado",
        value: "Copia_escrituras.PDF",
      },
    ],
  },
  {
    id: "5",
    title: "Certificado de libertad de gravamen (Urgente)",
    subTitle: "Tiempo estimado: 2–3 días hábiles",
    price: "MXN $2,800",
    description:
      "Obtén la validación oficial de ausencia de gravámenes en tiempo récord para tus trámites.",
    form: [
      {
        type: "text",
        name: "folio",
        placeholder: "Ingresa el número del folio real (Ej. 123456)",
        rules: MX_RULES.folioReal,
        labeled: {
          required: true,
          label: {
            title: "Número del folio real",
            color: "neutral1",
          },
        },
      },
      {
        type: "text",
        name: "nombrePropietario",
        placeholder:
          "Ingresa el nombre del propietario (Ej. 'Juan Pérez Martínez')",
        rules: MX_RULES.nombre,
        labeled: {
          required: true,
          label: {
            title: "Nombre del propietario",
            color: "neutral1",
          },
        },
      },
      {
        type: "text",
        name: "calleExterior",
        placeholder: "Calle y número del inmueble",
        rules: MX_RULES.calleExterior,
        labeled: {
          required: true,
          label: {
            title: "Calle y número exterior",
            color: "neutral1",
          },
        },
      },
      [
        {
          type: "text",
          name: "numeroInterior",
          placeholder: "Número interior del inmueble",
          rules: MX_RULES.numeroInterior,
          labeled: {
            required: true,
            label: {
              title: "Número interior",
              color: "neutral1",
            },
          },
        },
        tramiteRppAddress.zip,
      ],
      [
        tramiteRppAddress.state,
        tramiteRppAddress.municipality,
        tramiteRppAddress.colonia,
      ],
      {
        type: "textarea",
        name: "comentarios",
        placeholder: "Ingresa tus comentarios de ser necesarios ...",
        rules: MX_RULES.comentarios,
        labeled: {
          required: false,
          label: {
            title: "Comentarios o aclaraciones",
            color: "neutral1",
          },
        },
      },
      {
        type: "file",
        name: "escrituras",
        label: "Copia de las escrituras",
        labeled: {
          required: false,
          label: {
            title: "Copia de las escrituras",
            color: "neutral1",
          },
        },
      },
    ],
    data: [
      {
        icon: "material-symbols:description-outline-rounded",
        title: "Tipo de trámite",
        value: "Certificado de libertad de gravamen (Urgente)",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Nombre completo",
        value: "Marco Antonio Pérez Carreño",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Número del folio real",
        value: "123456789",
      },
      {
        icon: "material-symbols:contract-outline-rounded",
        title: "Dirección completa",
        value: [
          "Calle y número exterior: Lorem ipsum",
          "Número interior: Lorem ipsum",
          "Código postal: Lorem ipsum",
          "Demarcación territorial: Lorem ipsum",
          "Colonia:  Lorem ipsum",
          "Estado:  Lorem ipsum",
        ],
      },
      {
        icon: "material-symbols:paid-outline-rounded",
        title: "Costo del trámite",
        value: "MXN $2,800",
      },
      {
        icon: "material-symbols:nest-clock-farsight-analog-outline-rounded",
        title: "Tiempo estimado de la entrega",
        value: "2–3 días hábiles",
      },
      {
        icon: "material-symbols:attach-file-rounded",
        title: "Documento anexado",
        value: "Copia_escrituras.PDF",
      },
    ],
  },
]);
