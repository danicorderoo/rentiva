import { create } from "zustand";
import {
  FisicProspectInput,
  MoralProspectInput,
  BasicDataInput,
  WorkDataInput,
  SpouseInput,
  FisicReferencesInput,
  LastOwnerInput,
  FiadorInput,
  ObligadoSolidarioInput,
  MoralProspectBasicData,
  PrimaryContact,
  ProspectAddress,
  LegalRepresentative,
  MoralDocuments,
  MoralReferencesInput,
} from "~/api/prospect/types";

/* -------------------------------------------
   Types
------------------------------------------- */

export enum enumProspectType {
  FISIC = "FISIC",
  MORAL = "MORAL",
}

export interface ProspectFormData {
  // Tipo de prospecto
  prospectType: enumProspectType.FISIC | enumProspectType.MORAL | null;

  // Datos para prospecto físico
  fisicProspect: FisicProspectInput;

  // Datos para prospecto moral
  moralProspect: MoralProspectInput;

  // Estado del formulario
  currentStep: number;
  isLoading: boolean;
  errors: Record<string, string>;
}

export interface ProspectStore {
  // Estado
  data: ProspectFormData;

  // Acciones generales
  setProspectType: (type: enumProspectType) => void;
  setCurrentStep: (step: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (field: string, error: string) => void;
  clearErrors: () => void;
  resetForm: () => void;

  // Acciones para prospecto físico
  setFisicBasicData: (data: Partial<BasicDataInput>) => void;
  setFisicWorkData: (data: Partial<WorkDataInput>) => void;
  setFisicSpouse: (data: Partial<SpouseInput>) => void;
  setFisicReferences: (references: FisicReferencesInput[]) => void;
  setFisicLastOwner: (data: Partial<LastOwnerInput>) => void;
  setFiador: (data: Partial<FiadorInput>) => void;
  setFisicKinship: (data: string) => void;
  setFisicMaritalStatus: (status: ClientMaritalStatus) => void;
  setObligadoSolidario: (data: ObligadoSolidarioInput[]) => void;
  setFisicOccupants: (
    numberOfOccupants: number,
    numberOfAdults: number,
  ) => void;
  setFisicTransactionId: (transactionId: string) => void;
  setFisicIdProspect: (idProspect: string | null | undefined) => void;

  // Acciones para prospecto moral
  setMoralBasicData: (data: Partial<MoralProspectBasicData>) => void;
  setMoralPrimaryContact: (data: Partial<PrimaryContact>) => void;
  setMoralAddress: (data: Partial<ProspectAddress>) => void;
  setMoralRepresentatives: (representatives: LegalRepresentative[]) => void;
  setMoralDocuments: (data: Partial<MoralDocuments>) => void;
  setMoralReferences: (references: MoralReferencesInput[]) => void;
  setMoralTransactionId: (transactionId: string) => void;
  setMoralIdProspect: (idProspect: string | undefined) => void;

  // Utilidades
  getFisicProspectData: () => FisicProspectInput;
  getMoralProspectData: () => MoralProspectInput;
  isFormValid: () => boolean;

  // Funciones para cargar datos de prospecto existente (para edición)
  loadFisicProspectForEdit: (prospect: any) => void;
  loadMoralProspectForEdit: (prospect: any) => void;
}

/* -------------------------------------------
   Default Data
------------------------------------------- */

const defaultFisicProspect: FisicProspectInput = {
  idProspect: undefined,
  transactionId: "",
  basicData: {
    name: undefined,
    surename: undefined,
    email: undefined,
    nationality: undefined,
    localPhone: undefined,
    phone: undefined,
    rfc: undefined,
    typeOfId: undefined,
    readerCredential: undefined,
    immigrationDocument: undefined,
    proofAddress: undefined,
    maritalStatus: undefined,
  },
  numberOfOccupants: undefined,
  numberOfAdults: undefined,
  maritalStatus: "SINGLE",
  workData: {
    occupation: undefined,
    position: undefined,
    companyName: undefined,
    companyPhone: undefined,
    jobSeniority: undefined,
    antiquity: undefined,
    monthlyIncome: undefined,
    incomeStatements: undefined,
  },
  relationshipToApplicant: undefined,
  kinship: undefined,
  spouse: undefined,
  references: undefined,
  lastOwner: undefined,
};

const defaultMoralProspect: MoralProspectInput = {
  idProspect: undefined,
  transactionId: "",
  basicData: {
    name: "",
    email: "",
    phone: "",
    legalName: "",
    rfc: "",
    businessActivity: "",
    webPage: "",
  },
  primaryContact: {
    name: "",
    surename: "",
    email: "",
    phone: "",
  },
  address: {
    street: "",
    number: "",
    interior: "",
    neighbor: "",
    zip: "",
    city: "",
    state: "",
    country: "",
  },
  representatives: [],
  documents: {
    representativeIdDocument: "",
    articlesOfIncorporation: "",
    powerOfAttorney: "",
    rfcDocument: "",
    solvencyProofs: [],
  },
  references: [],
};

const defaultData: ProspectFormData = {
  prospectType: null,
  fisicProspect: defaultFisicProspect,
  moralProspect: defaultMoralProspect,
  currentStep: 0,
  isLoading: false,
  errors: {},
};

/* -------------------------------------------
   Store
------------------------------------------- */

export const useProspectStore = create<ProspectStore>((set, get) => ({
  data: defaultData,

  // Acciones generales
  setProspectType: (type: enumProspectType) =>
    set((state) => ({
      data: { ...state.data, prospectType: type },
    })),

  setCurrentStep: (step) =>
    set((state) => ({
      data: { ...state.data, currentStep: step },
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

  // Acciones para prospecto físico
  setFisicBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          basicData: { ...state.data.fisicProspect.basicData, ...data },
        },
      },
    })),

  setFisicWorkData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          workData: { ...state.data.fisicProspect.workData, ...data },
        },
      },
    })),

  setFisicSpouse: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          spouse: { ...state.data.fisicProspect.spouse, ...data },
        },
      },
    })),

  setFisicReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          references,
        },
      },
    })),

  setFisicLastOwner: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          lastOwner: { ...state.data.fisicProspect.lastOwner, ...data },
        },
      },
    })),

  setFiador: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          fiador: { ...state.data.fisicProspect.fiador, ...data },
        },
      },
    })),

  setObligadoSolidario: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          obligadoSolidario: data,
        },
      },
    })),

  setFisicOccupants: (numberOfOccupants, numberOfAdults) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          numberOfOccupants,
          numberOfAdults,
        },
      },
    })),

  setFisicKinship: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          kinship: data,
        },
      },
    })),

  setFisicMaritalStatus: (status) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          maritalStatus: status,
        },
      },
    })),

  setFisicTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          transactionId,
        },
      },
    })),

  setFisicIdProspect: (idProspect) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicProspect: {
          ...state.data.fisicProspect,
          idProspect: idProspect ?? undefined,
        },
      },
    })),

  // Acciones para prospecto moral
  setMoralBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          basicData: { ...state.data.moralProspect.basicData, ...data },
        },
      },
    })),

  setMoralPrimaryContact: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          primaryContact: {
            ...state.data.moralProspect.primaryContact,
            ...data,
          },
        },
      },
    })),

  setMoralAddress: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          address: { ...state.data.moralProspect.address, ...data },
        },
      },
    })),

  setMoralRepresentatives: (representatives) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          representatives,
        },
      },
    })),

  setMoralDocuments: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          documents: { ...state.data.moralProspect.documents, ...data },
        },
      },
    })),

  setMoralReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          references,
        },
      },
    })),

  setMoralTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          transactionId,
        },
      },
    })),

  setMoralIdProspect: (idProspect) =>
    set((state) => ({
      data: {
        ...state.data,
        moralProspect: {
          ...state.data.moralProspect,
          idProspect,
        },
      },
    })),

  // Utilidades
  getFisicProspectData: () => {
    const { data } = get();
    return data.fisicProspect;
  },

  getMoralProspectData: () => {
    const { data } = get();
    return data.moralProspect;
  },

  isFormValid: () => {
    const { data } = get();
    const { prospectType, fisicProspect, moralProspect } = data;

    if (!prospectType) return false;

    if (prospectType === "FISIC") {
      return !!(
        fisicProspect.basicData?.name &&
        fisicProspect.basicData?.email &&
        fisicProspect.basicData?.phone
      );
    }

    if (prospectType === "MORAL") {
      return !!(
        moralProspect.basicData?.name &&
        moralProspect.basicData?.email &&
        moralProspect.basicData?.phone &&
        moralProspect.transactionId
      );
    }

    return false;
  },

  // Funciones para cargar datos de prospecto existente (para edición)
  loadFisicProspectForEdit: (prospect: any) => {
    console.log("[ProspectStore] Loading fisic prospect for edit:", prospect);
    set((state) => ({
      data: {
        ...state.data,
        prospectType: enumProspectType.FISIC,
        fisicProspect: {
          idProspect: prospect._id,
          transactionId: prospect.transaction,
          basicData: {
            name: prospect.prospect?.name || undefined,
            surename: prospect.prospect?.surename || undefined,
            email: prospect.prospect?.email || undefined,
            nationality: prospect.prospect?.nationality || undefined,
            localPhone: prospect.prospect?.localPhone || undefined,
            phone: prospect.prospect?.phone || undefined,
            rfc: prospect.prospect?.rfc || undefined,
            typeOfId: prospect.prospect?.typeOfId || undefined,
            readerCredential: prospect.prospect?.readerCredential || undefined,
            immigrationDocument:
              prospect.prospect?.immigrationDocument || undefined,
            proofAddress: prospect.prospect?.proofAddress || undefined,
            maritalStatus: prospect.prospect?.maritalStatus || undefined,
          },
          numberOfOccupants: prospect.prospect?.numberOfOccupants || undefined,
          numberOfAdults: prospect.prospect?.numberOfAdults || undefined,
          maritalStatus: prospect.prospect?.maritalStatus || undefined,
          workData: {
            occupation: prospect.prospect?.workData?.occupation || undefined,
            position: prospect.prospect?.workData?.position || undefined,
            companyName: prospect.prospect?.workData?.companyName || undefined,
            companyPhone:
              prospect.prospect?.workData?.companyPhone || undefined,
            jobSeniority:
              prospect.prospect?.workData?.jobSeniority || undefined,
            antiquity: prospect.prospect?.workData?.antiquity || undefined,
            monthlyIncome:
              prospect.prospect?.workData?.monthlyIncome || undefined,
            incomeStatements:
              prospect.prospect?.workData?.incomeStatements || undefined,
          },
          relationshipToApplicant:
            prospect.prospect?.relationshipToApplicant || undefined,
          kinship: prospect.prospect?.kinship || undefined,
          spouse: prospect.prospect?.spouse
            ? {
                name: prospect.prospect.spouse.name || undefined,
                surename: prospect.prospect.spouse.surename || undefined,
                email: prospect.prospect.spouse.email || undefined,
                cellPhone: prospect.prospect.spouse.cellPhone || undefined,
                rfc: prospect.prospect.spouse.rfc || undefined,
                marriageCertificate:
                  prospect.prospect.spouse.marriageCertificate || undefined,
                workData: prospect.prospect.spouse.workData
                  ? {
                      occupancy:
                        prospect.prospect.spouse.workData.occupancy ||
                        undefined,
                      companyPhone:
                        prospect.prospect.spouse.workData.companyPhone ||
                        undefined,
                    }
                  : undefined,
              }
            : undefined,
          references: prospect.prospect?.references
            ? prospect.prospect.references.map((r: any) => ({
                name: r.name || "",
                yearsKnown: r.yearsKnown || 0,
                phone: r.phone || "",
                relation: r.relation || "",
              }))
            : undefined,
          lastOwner: prospect.prospect?.lastOwner
            ? {
                name: prospect.prospect.lastOwner.name || undefined,
                phone: prospect.prospect.lastOwner.phone || undefined,
                timeOfRentInActualProperty:
                  prospect.prospect.lastOwner.timeOfRentInActualProperty ||
                  undefined,
              }
            : undefined,
        },
      },
    }));
    console.log(
      "[ProspectStore] Fisic prospect loaded, new state:",
      get().data,
    );
  },

  loadMoralProspectForEdit: (prospect: any) => {
    console.log("[ProspectStore] Loading moral prospect for edit:", prospect);
    set((state) => ({
      data: {
        ...state.data,
        prospectType: enumProspectType.MORAL,
        moralProspect: {
          idProspect: prospect._id,
          transactionId: prospect.transaction,
          basicData: {
            name: prospect.prospect?.name || "",
            email: prospect.prospect?.email || "",
            phone: prospect.prospect?.phone || "",
            legalName: prospect.prospect?.legalName || "",
            rfc: prospect.prospect?.rfc || "",
            businessActivity: prospect.prospect?.businessActivity || "",
            webPage: prospect.prospect?.webPage || "",
          },
          primaryContact: {
            name: prospect.prospect?.primaryContact?.name || "",
            surename: prospect.prospect?.primaryContact?.surename || "",
            email: prospect.prospect?.primaryContact?.email || "",
            phone: prospect.prospect?.primaryContact?.phone || "",
          },
          address: {
            street: prospect.prospect?.address?.street || "",
            number: prospect.prospect?.address?.number || "",
            interior: prospect.prospect?.address?.interior || "",
            neighbor: prospect.prospect?.address?.neighbor || "",
            zip: prospect.prospect?.address?.zip || "",
            city: prospect.prospect?.address?.city || "",
            state: prospect.prospect?.address?.state || "",
            country: prospect.prospect?.address?.country || "",
          },
          representatives: prospect.prospect?.representatives || [],
          // La query devuelve los documentos planos (no bajo `documents`).
          documents: {
            representativeIdDocument:
              prospect.prospect?.representativeIdDocument || "",
            articlesOfIncorporation:
              prospect.prospect?.articlesOfIncorporation || "",
            powerOfAttorney: prospect.prospect?.powerOfAttorney || "",
            rfcDocument: prospect.prospect?.rfcDocument || "",
            solvencyProofs: prospect.prospect?.solvencyProofs || [],
          },
          references: prospect.prospect?.references || [],
        },
      },
    }));
    console.log(
      "[ProspectStore] Moral prospect loaded, new state:",
      get().data,
    );
  },
}));
