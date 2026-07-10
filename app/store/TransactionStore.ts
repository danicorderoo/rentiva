import { create } from "zustand";
import { CreateClientInput } from "~/api/client/types";
import {
  BankDetails,
  CreateBasicPropertyVariables,
  OwnerEntityType,
  Owners,
  PropertyType,
  PropertyTypeEnum,
} from "~/api/property/types";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import {
  CustomClausesInput,
  MaintenanceFeeIncludedType,
  PropertyUseType,
  TransactionType,
} from "~/api/transactions/types";

/* -------------------------------------------
   Types
------------------------------------------- */

export interface TransactionData {
  id: string;
  email: string;
  type: TransactionType;
  asertaCaseId?: string | null;
  rental: {
    amount: number | undefined;
    policyProductId: string | null;
  };
  owner: {
    ownerType: OwnerEntityEnum;
  };
  property: {
    PropertyType: PropertyTypeEnum | string;
    id: string | null;
  };

  leaseDetails: {
    monthlyRent: number | undefined;
    startDate: string | null;
    durationInMonths: number | undefined;
    propertyUse: PropertyUseType;
    specificUse: string;
    securityDeposit: {
      required: boolean;
      amount: number | undefined;
      additional: number | undefined;
    };
    customClauses: CustomClausesInput;
  };

  step: {
    incompleteStep: string;
    index: number;
    pendingFormStep: boolean;
  };

  owners: Owners;
}

export interface TransactionStore {
  // Steps
  step: number;
  setStep: (step: number) => void;

  stepControl: number;
  setStepControl: (stepControl: number) => void;

  // Transaction state
  typeClient: OwnerEntityType | null;
  setTypeClient: (type: OwnerEntityType) => void;

  propertyId: string;
  setPropertyId: (id: string | null) => void;

  client: CreateClientInput | null;
  setClient: (client: CreateClientInput | null) => void;

  // Main transaction data
  data: TransactionData;
  setData: (
    updater: TransactionData | ((prev: TransactionData) => TransactionData),
  ) => void;

  // Owners / property
  setOwner: (owner: Owners) => void;
  setBankDetails: (bank: BankDetails) => void;
  setIdOwner: (id: string) => void;
  setIdProperty: (id: string) => void;

  // Property creation data
  property: CreateBasicPropertyVariables | null;
  setProperty: (
    upd:
      | CreateBasicPropertyVariables
      | null
      | ((
          prev: CreateBasicPropertyVariables | null,
        ) => CreateBasicPropertyVariables | null),
  ) => void;
}

/* -------------------------------------------
   Default Data
------------------------------------------- */

const defaultOwners: Owners = {
  type: "LANDLORD",
  owner: {
    ownerType: OwnerEntityEnum.CLIENT,
    ownerId: null,
    typeRef: "Client",
    bankDetails: {
      accountHolder: "",
      accountNumber: "",
      bank: "",
      clabe: "",
      isCashPayment: false,
    },
  },
};

const defaultData: TransactionData = {
  id: "",
  email: "",
  owner: {
    ownerType: OwnerEntityEnum.CLIENT,
  },
  type: TransactionType.LEGAL_POLICIES,
  rental: {
    amount: undefined,
    policyProductId: null,
  },
  property: {
    PropertyType: PropertyType.HOME,
    id: null,
  },
  leaseDetails: {
    monthlyRent: undefined,
    // Sin fecha por defecto: el usuario la elige y no puede ser anterior a hoy
    startDate: null,
    durationInMonths: undefined,
    // undefined (en runtime) para que "Destino o tipo de inmueble" caiga al tipo
    // de inmueble seleccionado en pasos previos (data.property.PropertyType), no
    // a HOUSE. El cast mantiene el tipo sin romper consumidores.
    propertyUse: undefined as unknown as PropertyUseType,
    specificUse: "",
    securityDeposit: {
      required: false,
      amount: undefined,
      additional: undefined,
    },
    customClauses: {
      attachInventory: true,
      lateFees: true,
      maintenanceFeeIncluded: MaintenanceFeeIncludedType.NOT_INCLUDED,
      maintenanceAmount: undefined,
      monthlyPercentage: "",
      parking: true,
      noParkingNumber: true,
      parkingSpaceNumber: "",
      petsAllowed: true,
      useOfCommonAreas: true,
      otherSpecifications: "",
    },
  },
  step: {
    incompleteStep: "",
    index: 0,
    pendingFormStep: false,
  },
  owners: defaultOwners,
};

/* -------------------------------------------
   Store
------------------------------------------- */

export const useTransactionStore = create<TransactionStore>((set) => ({
  /* ------------------ Steps ------------------ */
  step: 0,
  setStep: (step) => set({ step }),

  stepControl: 0,
  setStepControl: (stepControl) => set({ stepControl }),

  /* ------------------ State ------------------ */
  typeClient: null,
  propertyId: "",
  client: null,

  setPropertyId: (id) => set({ propertyId: id }),
  setClient: (client) => set({ client }),

  /* ------------------ Data ------------------ */
  data: defaultData,

  setData: (updater) =>
    set((state) => ({
      data: typeof updater === "function" ? updater(state.data) : updater,
    })),

  /* ------------------ Owners ------------------ */
  setTypeClient: (type) =>
    set((state) => ({
      typeClient: type,
      data: {
        ...state.data,
        owners: {
          ...defaultOwners,
          owner: {
            ...defaultOwners.owner,
            type,
            typeRef: type === "CLIENT" ? "Client" : "Company",
          },
        },
      },
    })),

  setOwner: (owner) =>
    set((state) => ({
      data: { ...state.data, owners: owner },
    })),

  setBankDetails: (bankDetails) =>
    set((state) => ({
      data: {
        ...state.data,
        owners: {
          ...state.data.owners,
          owner: {
            ...state.data.owners.owner,
            bankDetails: { ...bankDetails },
          },
        },
      },
    })),

  setIdOwner: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        owners: {
          ...state.data.owners,
          owner: { ...state.data.owners.owner, ownerId: id },
        },
      },
    })),

  setIdProperty: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        property: { ...state.data.property, id },
      },
    })),

  property: null,

  setProperty: (updater) =>
    set((state) => ({
      property:
        typeof updater === "function" ? updater(state.property) : updater,
    })),
}));
