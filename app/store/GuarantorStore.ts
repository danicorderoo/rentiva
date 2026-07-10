import { create } from "zustand";
import {
  FiadorInput,
  MoralProspectGuarantorInput,
  BasicData,
  WorkDataGuarantor,
  SpouseInput,
  FisicReferencesInput,
  GuaranteeProperty,
  MoralProspectBasicData,
  PrimaryContact,
  ProspectAddress,
  LegalRepresentative,
  MoralGuarantorDocuments,
  MoralReferencesInput,
} from "~/api/guarantor/types";

/* -------------------------------------------
   Types
------------------------------------------- */

export enum enumGuarantorType {
  FISIC = "FISIC",
  MORAL = "MORAL",
}

export interface GuarantorFormData {
  // Tipo de garante
  guarantorType: enumGuarantorType.FISIC | enumGuarantorType.MORAL | null;

  // Datos para garante físico
  fisicGuarantor: FiadorInput;

  // Datos para garante moral
  moralGuarantor: MoralProspectGuarantorInput;

  // Id del cliente seleccionado en el searchbar
  selectedClientId: string | null;

  // Estado del formulario
  currentStep: number;
  isLoading: boolean;
  errors: Record<string, string>;
}

export interface GuarantorStore {
  // Estado
  data: GuarantorFormData;

  // Acciones generales
  setGuarantorType: (type: enumGuarantorType) => void;
  setCurrentStep: (step: number) => void;
  setSelectedClientId: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (field: string, error: string) => void;
  clearErrors: () => void;
  resetForm: () => void;

  // Acciones para garante físico
  setFisicBasicData: (data: Partial<BasicData>) => void;
  setFisicMaritalStatus: (status: string) => void;
  setFisicWorkData: (data: Partial<WorkDataGuarantor>) => void;
  setFisicSpouse: (data: Partial<SpouseInput>) => void;
  setFisicReferences: (references: FisicReferencesInput[]) => void;
  setFisicGuaranteeProperty: (data: Partial<GuaranteeProperty>) => void;
  setFisicAddress: (data: Partial<ProspectAddress>) => void;
  setFisicRelationshipToApplicant: (relationship: string) => void;
  setFisicTransactionId: (transactionId: string) => void;
  setFisicIdProspect: (idProspect: string) => void;
  setFisicGuarantorId: (guarantorId: string | undefined) => void;

  // Acciones para garante moral
  setMoralBasicData: (data: Partial<MoralProspectBasicData>) => void;
  setMoralPrimaryContact: (data: Partial<PrimaryContact>) => void;
  setMoralAddress: (data: Partial<ProspectAddress>) => void;
  setMoralRepresentatives: (representatives: LegalRepresentative[]) => void;
  setMoralDocuments: (data: Partial<MoralGuarantorDocuments>) => void;
  setMoralReferences: (references: MoralReferencesInput[]) => void;
  setMoralGuaranteeProperty: (data: Partial<GuaranteeProperty>) => void;
  setMoralTransactionId: (transactionId: string) => void;
  setMoralIdProspect: (idProspect: string) => void;
  setMoralGuarantorId: (guarantorId: string | undefined) => void;

  // Utilidades
  getFisicGuarantorData: () => FiadorInput;
  getMoralGuarantorData: () => MoralProspectGuarantorInput;
  isFormValid: () => boolean;

  // Funciones para cargar datos de garante existente (para edición)
  loadFisicGuarantorForEdit: (guarantor: any) => void;
  loadMoralGuarantorForEdit: (guarantor: any) => void;
}

/* -------------------------------------------
   Default Data
------------------------------------------- */

const defaultFisicGuarantor: FiadorInput = {
  guarantorId: undefined,
  idTransaction: "",
  idProspect: "",
  basicData: {
    name: undefined,
    surename: undefined,
    email: undefined,
    nationality: undefined,
    localPhone: undefined,
    phone: undefined,
    cellPhone: undefined,
    rfc: undefined,
    typeOfId: undefined,
  },
  maritalStatus: undefined,
  spouse: undefined,
  workData: {
    companyName: undefined,
    occupation: undefined,
    position: undefined,
    companyPhone: undefined,
    department: undefined,
    antiquity: undefined,
  },
  address: {
    street: undefined,
    number: undefined,
    interior: undefined,
    neighbor: undefined,
    zip: undefined,
    city: undefined,
    state: undefined,
    country: undefined,
    territorialDivision: undefined,
    province: undefined,
  },
  guaranteeProperty: undefined,
  references: undefined,
  relationshipToApplicant: undefined,
};

const defaultMoralGuarantor: MoralProspectGuarantorInput = {
  idGuarantor: undefined,
  idProspect: undefined,
  transactionId: "",
  basicData: {
    legalName: undefined,
    commercialName: undefined,
    rfc: undefined,
    constitutionDate: undefined,
    giro: undefined,
  },
  primaryContact: {
    name: undefined,
    surename: undefined,
    email: undefined,
    phone: undefined,
    position: undefined,
  },
  address: {
    street: undefined,
    number: undefined,
    interior: undefined,
    neighbor: undefined,
    zip: undefined,
    city: undefined,
    state: undefined,
    country: undefined,
    territorialDivision: undefined,
    province: undefined,
  },
  representatives: undefined,
  references: undefined,
  documents: {
    representativeIdDocument: undefined,
    articlesOfIncorporation: undefined,
    powerOfAttorney: undefined,
    rfcDocument: undefined,
    solvencyProofs: undefined,
    proofAddress: undefined,
    propertyDeedDocument: undefined,
    propertyTaxCertificate: undefined,
  },
};

const defaultData: GuarantorFormData = {
  guarantorType: null,
  fisicGuarantor: defaultFisicGuarantor,
  moralGuarantor: defaultMoralGuarantor,
  selectedClientId: null,
  currentStep: 0,
  isLoading: false,
  errors: {},
};

/* -------------------------------------------
   Store
------------------------------------------- */

export const useGuarantorStore = create<GuarantorStore>((set, get) => ({
  data: defaultData,

  // Acciones generales
  setGuarantorType: (type: enumGuarantorType) =>
    set((state) => ({
      data: { ...state.data, guarantorType: type },
    })),

  setCurrentStep: (step) =>
    set((state) => ({
      data: { ...state.data, currentStep: step },
    })),

  setSelectedClientId: (id) =>
    set((state) => ({
      data: { ...state.data, selectedClientId: id },
    })),

  setLoading: (loading) =>
    set((state) => ({
      data: { ...state.data, isLoading: loading },
    })),

  setError: (field, error) =>
    set((state) => ({
      data: {
        ...state.data,
        errors: { ...state.data.errors, [field]: error },
      },
    })),

  clearErrors: () =>
    set((state) => ({
      data: { ...state.data, errors: {} },
    })),

  resetForm: () => set({ data: defaultData }),

  // Acciones para garante físico
  setFisicBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          basicData: { ...state.data.fisicGuarantor.basicData, ...data },
        },
      },
    })),

  setFisicMaritalStatus: (status) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          maritalStatus: status as any,
        },
      },
    })),

  setFisicWorkData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          workData: { ...state.data.fisicGuarantor.workData, ...data },
        },
      },
    })),

  setFisicSpouse: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          spouse: { ...state.data.fisicGuarantor.spouse, ...data },
        },
      },
    })),

  setFisicReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          references,
        },
      },
    })),

  setFisicGuaranteeProperty: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          guaranteeProperty: {
            ...state.data.fisicGuarantor.guaranteeProperty,
            ...data,
          },
        },
      },
    })),

  setFisicAddress: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          address: { ...state.data.fisicGuarantor.address, ...data },
        },
      },
    })),

  setFisicRelationshipToApplicant: (relationship) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          relationshipToApplicant: relationship,
        },
      },
    })),

  setFisicTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          idTransaction: transactionId,
        },
      },
    })),

  setFisicIdProspect: (idProspect) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          idProspect,
        },
      },
    })),

  setFisicGuarantorId: (guarantorId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicGuarantor: {
          ...state.data.fisicGuarantor,
          guarantorId,
        },
      },
    })),

  // Acciones para garante moral
  setMoralBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          basicData: { ...state.data.moralGuarantor.basicData, ...data },
        },
      },
    })),

  setMoralPrimaryContact: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          primaryContact: {
            ...state.data.moralGuarantor.primaryContact,
            ...data,
          },
        },
      },
    })),

  setMoralAddress: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          address: { ...state.data.moralGuarantor.address, ...data },
        },
      },
    })),

  setMoralRepresentatives: (representatives) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          representatives,
        },
      },
    })),

  setMoralDocuments: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          documents: { ...state.data.moralGuarantor.documents, ...data },
        },
      },
    })),

  setMoralReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          references,
        },
      },
    })),

  setMoralGuaranteeProperty: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          guaranteeProperty: {
            ...state.data.moralGuarantor.guaranteeProperty,
            ...data,
          },
        },
      },
    })),

  setMoralTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          transactionId,
        },
      },
    })),

  setMoralIdProspect: (idProspect) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          idProspect,
        },
      },
    })),

  setMoralGuarantorId: (guarantorId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralGuarantor: {
          ...state.data.moralGuarantor,
          idGuarantor: guarantorId,
        },
      },
    })),

  // Utilidades
  getFisicGuarantorData: () => {
    const { data } = get();
    return data.fisicGuarantor;
  },

  getMoralGuarantorData: () => {
    const { data } = get();
    return data.moralGuarantor;
  },

  isFormValid: () => {
    const { data } = get();
    const { guarantorType, fisicGuarantor, moralGuarantor } = data;

    if (!guarantorType) return false;

    if (guarantorType === "FISIC") {
      return !!(
        fisicGuarantor.basicData?.name &&
        fisicGuarantor.basicData?.email &&
        fisicGuarantor.idTransaction &&
        fisicGuarantor.idProspect
      );
    }

    if (guarantorType === "MORAL") {
      return !!(
        moralGuarantor.basicData?.legalName &&
        moralGuarantor.primaryContact?.email &&
        moralGuarantor.transactionId &&
        moralGuarantor.idProspect
      );
    }

    return false;
  },

  // Funciones para cargar datos de garante existente (para edición)
  loadFisicGuarantorForEdit: (guarantor: any) => {
    console.log(
      "[GuarantorStore] loadFisicGuarantorForEdit - Input:",
      guarantor,
    );

    // Los datos vienen en guarantor.prospectGuarantor
    const guarantorData = guarantor.prospectGuarantor || guarantor;

    set((state) => ({
      data: {
        ...state.data,
        guarantorType: enumGuarantorType.FISIC,
        fisicGuarantor: {
          guarantorId: guarantor._id, // ✅ ID de la relación de garantía, no del cliente
          idTransaction: "",
          idProspect: "",
          basicData: {
            name: guarantorData.name || undefined,
            surename: guarantorData.surename || undefined,
            email: guarantorData.email || undefined,
            nationality: guarantorData.nationality || undefined,
            localPhone: guarantorData.localPhone || undefined,
            phone: guarantorData.cellPhone || undefined,
            cellPhone: guarantorData.cellPhone || undefined,
            rfc: guarantorData.rfc || undefined,
            typeOfId: guarantorData.typeOfId || undefined,
          },
          maritalStatus: guarantorData.maritalStatus || undefined,
          spouse: guarantorData.spouse || undefined,
          workData: guarantorData.workData || {
            occupation: undefined,
            position: undefined,
            companyPhone: undefined,
            department: undefined,
            antiquity: undefined,
          },
          address: guarantorData.address
            ? {
                street: guarantorData.address.street || undefined,
                number: guarantorData.address.number || undefined,
                interior: guarantorData.address.interior || undefined,
                zip: guarantorData.address.zip || undefined,
                state: guarantorData.address.state || undefined,
                province: guarantorData.address.province || undefined,
                neighbor: guarantorData.address.neighbor || undefined,
                city: guarantorData.address.city || undefined,
                country: guarantorData.address.country || undefined,
              }
            : undefined,
          guaranteeProperty: guarantor.propiedad
            ? {
                propertyId: guarantor.propiedad._id || undefined,
                propertyGuaranteeStatus:
                  guarantor.propiedad.propertyGuaranteeStatus || undefined,
                address: guarantor.propiedad.address || undefined,
                propertyType: guarantor.propiedad.propertyType || undefined,
              }
            : undefined,
          references: guarantorData.references || undefined,
          relationshipToApplicant:
            guarantorData.relationshipToApplicant || undefined,
        },
      },
    }));
  },

  loadMoralGuarantorForEdit: (guarantor: any) => {
    console.log(
      "[GuarantorStore] loadMoralGuarantorForEdit - Input:",
      guarantor,
    );

    // Los datos vienen en guarantor.prospectGuarantor
    const guarantorData = guarantor.prospectGuarantor || guarantor;

    set((state) => ({
      data: {
        ...state.data,
        guarantorType: enumGuarantorType.MORAL,
        moralGuarantor: {
          idGuarantor: guarantor._id,
          idProspect: "",
          transactionId: "",
          basicData: {
            legalName: guarantorData.legalName || undefined,
            commercialName: guarantorData.commercialName || undefined,
            rfc: guarantorData.rfc || undefined,
            constitutionDate: guarantorData.constitutionDate || undefined,
            giro: guarantorData.giro || undefined,
          },
          primaryContact: guarantorData.primaryContact
            ? {
                name: guarantorData.primaryContact.name || undefined,
                surename: guarantorData.primaryContact.surename || undefined,
                email: guarantorData.primaryContact.email || undefined,
                phone: guarantorData.primaryContact.phone || undefined,
                position: guarantorData.primaryContact.position || undefined,
              }
            : undefined,
          address: guarantorData.address
            ? {
                street: guarantorData.address.street || undefined,
                number: guarantorData.address.number || undefined,
                interior: guarantorData.address.interior || undefined,
                zip: guarantorData.address.zip || undefined,
                state: guarantorData.address.state || undefined,
                province: guarantorData.address.province || undefined,
                neighbor: guarantorData.address.neighbor || undefined,
                city: guarantorData.address.city || undefined,
                country: guarantorData.address.country || undefined,
              }
            : undefined,
          representatives: guarantorData.representatives || undefined,
          references: guarantorData.references || undefined,
          documents: guarantorData.documents || undefined,
        },
      },
    }));
  },
}));
