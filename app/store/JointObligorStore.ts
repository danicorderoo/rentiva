import { create } from "zustand";
import {
  ObligadoSolidarioInput,
  MoralObligadoSolidarioInput,
  BasicData,
  WorkDataInput,
  SpouseInput,
  FisicReferencesInput,
  MoralProspectBasicData,
  PrimaryContact,
  ProspectAddress,
  LegalRepresentative,
  MoralDocuments,
  MoralReferencesInput,
  ObligadoSolidarioDataInput,
  MoralObligadoSolidarioDataInput,
} from "~/api/obligadoSolidario/types";

/* -------------------------------------------
   Types
------------------------------------------- */

export enum enumJointObligorType {
  FISIC = "FISIC",
  MORAL = "MORAL",
}

export interface JointObligorFormData {
  // Tipo de obligado solidario
  jointObligorType:
    | enumJointObligorType.FISIC
    | enumJointObligorType.MORAL
    | null;

  // Datos para obligado solidario físico
  fisicJointObligor: ObligadoSolidarioInput;

  // Datos para obligado solidario moral
  moralJointObligor: MoralObligadoSolidarioInput;

  // Estado del formulario
  currentStep: number;
  isLoading: boolean;
  errors: Record<string, string>;
}

export interface JointObligorStore {
  // Estado
  data: JointObligorFormData;

  // Acciones generales
  setJointObligorType: (type: enumJointObligorType) => void;
  setCurrentStep: (step: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (field: string, error: string) => void;
  clearErrors: () => void;
  resetForm: () => void;

  // Acciones para obligado solidario físico
  setFisicBasicData: (data: Partial<BasicData>) => void;
  setFisicWorkData: (data: Partial<WorkDataInput>) => void;
  setFisicSpouse: (data: Partial<SpouseInput>) => void;
  setFisicReferences: (references: FisicReferencesInput[]) => void;
  setFisicOccupants: (
    numberOfOccupants: number,
    numberOfAdults: number,
  ) => void;
  setFisicMaritalStatus: (maritalStatus: string) => void;
  setFisicTransactionId: (transactionId: string) => void;
  setFisicProspectId: (prospectId: string) => void;
  setFisicClientId: (clientId: string) => void;

  // Acciones para obligado solidario moral
  setMoralBasicData: (data: Partial<MoralProspectBasicData>) => void;
  setMoralPrimaryContact: (data: Partial<PrimaryContact>) => void;
  setMoralAddress: (data: Partial<ProspectAddress>) => void;
  setMoralRepresentatives: (representatives: LegalRepresentative[]) => void;
  setMoralDocuments: (data: Partial<MoralDocuments>) => void;
  setMoralReferences: (references: MoralReferencesInput[]) => void;
  setMoralTransactionId: (transactionId: string) => void;
  setMoralProspectId: (prospectId: string) => void;
  setMoralClientId: (clientId: string) => void;

  // Utilidades
  getFisicJointObligorData: () => ObligadoSolidarioInput;
  getMoralJointObligorData: () => MoralObligadoSolidarioInput;
  isFormValid: () => boolean;

  // Funciones para cargar datos existentes (para edición)
  loadFisicJointObligorForEdit: (jointObligor: any) => void;
  loadMoralJointObligorForEdit: (jointObligor: any) => void;
}

/* -------------------------------------------
   Default Data
------------------------------------------- */

const defaultFisicJointObligor: ObligadoSolidarioInput = {
  transactionId: "",
  prospectId: "",
  obligadoSolidarioData: [
    {
      clientId: "",
      basicData: {
        name: "",
        surename: "",
        email: "",
        nationality: "",
        localPhone: "",
        phone: "",
        rfc: "",
        typeOfId: "",
      },
      numberOfOccupants: 0,
      numberOfAdults: 0,
      maritalStatus: "SINGLE",
      spouse: {
        name: "",
        surename: "",
        email: "",
        marriageCertificate: "",
        workData: {
          companyPhone: "",
          occupancy: "",
        },
        rfc: "",
        cellPhone: "",
      },
      rfcWithKey: "",
      workData: {
        occupation: "",
        position: "",
        companyName: "",
        companyPhone: "",
        jobSeniority: "",
        monthlyIncome: 0,
        incomeStatements: [],
        antiquity: "",
      },
      references: [],
      lastOwner: {
        name: "",
        phone: "",
        timeOfRentInActualProperty: "",
      },
    },
  ],
};

const defaultMoralJointObligor: MoralObligadoSolidarioInput = {
  transactionId: "",
  prospectId: "",
  obligadoSolidarioData: [
    {
      clientId: "",
      basicData: {
        legalName: "",
        commercialName: "",
        rfc: "",
        constitutionDate: "",
        giro: "",
      },
      primaryContact: {
        name: "",
        surename: "",
        email: "",
        phone: "",
        position: "",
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
        province: "",
        territorialDivision: "",
      },
      representatives: [],
      documents: {
        representativeIdDocument: "",
        articlesOfIncorporation: "",
        powerOfAttorney: "",
        rfcDocument: "",
        solvencyProofs: [],
        proofAddress: "",
        propertyDeedDocument: "",
        propertyTaxCertificate: "",
      },
      references: [],
    },
  ],
};

const defaultData: JointObligorFormData = {
  jointObligorType: null,
  fisicJointObligor: defaultFisicJointObligor,
  moralJointObligor: defaultMoralJointObligor,
  currentStep: 0,
  isLoading: false,
  errors: {},
};

/* -------------------------------------------
   Store
------------------------------------------- */

export const useJointObligorStore = create<JointObligorStore>((set, get) => ({
  data: defaultData,

  // Acciones generales
  setJointObligorType: (type: enumJointObligorType) =>
    set((state) => ({
      data: { ...state.data, jointObligorType: type },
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

  // Acciones para obligado solidario físico
  setFisicBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      basicData: { ...item.basicData, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicWorkData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      workData: { ...item.workData, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicSpouse: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      spouse: { ...item.spouse, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      references,
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicOccupants: (numberOfOccupants, numberOfAdults) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      numberOfOccupants,
                      numberOfAdults,
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicMaritalStatus: (maritalStatus) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      maritalStatus,
                    }
                  : item,
            ),
        },
      },
    })),

  setFisicTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          transactionId,
        },
      },
    })),

  setFisicProspectId: (prospectId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          prospectId,
        },
      },
    })),

  setFisicClientId: (clientId) =>
    set((state) => ({
      data: {
        ...state.data,
        fisicJointObligor: {
          ...state.data.fisicJointObligor,
          obligadoSolidarioData:
            state.data.fisicJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      clientId,
                    }
                  : item,
            ),
        },
      },
    })),

  // Acciones para obligado solidario moral
  setMoralBasicData: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      basicData: { ...item.basicData, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralPrimaryContact: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      primaryContact: { ...item.primaryContact, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralAddress: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      address: { ...item.address, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralRepresentatives: (representatives) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      representatives,
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralDocuments: (data) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      documents: { ...item.documents, ...data },
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralReferences: (references) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      references,
                    }
                  : item,
            ),
        },
      },
    })),

  setMoralTransactionId: (transactionId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          transactionId,
        },
      },
    })),

  setMoralProspectId: (prospectId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          prospectId,
        },
      },
    })),

  setMoralClientId: (clientId) =>
    set((state) => ({
      data: {
        ...state.data,
        moralJointObligor: {
          ...state.data.moralJointObligor,
          obligadoSolidarioData:
            state.data.moralJointObligor.obligadoSolidarioData?.map(
              (item, index) =>
                index === 0
                  ? {
                      ...item,
                      clientId,
                    }
                  : item,
            ),
        },
      },
    })),

  // Utilidades
  getFisicJointObligorData: () => {
    const { data } = get();
    return data.fisicJointObligor;
  },

  getMoralJointObligorData: () => {
    const { data } = get();
    return data.moralJointObligor;
  },

  isFormValid: () => {
    const { data } = get();
    const { jointObligorType, fisicJointObligor, moralJointObligor } = data;

    if (!jointObligorType) return false;

    if (jointObligorType === "FISIC") {
      const firstItem = fisicJointObligor.obligadoSolidarioData?.[0];
      return !!(
        firstItem?.basicData?.name &&
        firstItem?.basicData?.email &&
        firstItem?.basicData?.phone &&
        fisicJointObligor.transactionId &&
        fisicJointObligor.prospectId
      );
    }

    if (jointObligorType === "MORAL") {
      const firstItem = moralJointObligor.obligadoSolidarioData?.[0];
      return !!(
        firstItem?.basicData?.legalName &&
        firstItem?.primaryContact?.email &&
        firstItem?.primaryContact?.phone &&
        moralJointObligor.transactionId &&
        moralJointObligor.prospectId
      );
    }

    return false;
  },

  // Funciones para cargar datos existentes (para edición)
  loadFisicJointObligorForEdit: (jointObligor: any) => {
    console.log("[loadFisicJointObligorForEdit] Loading data:", jointObligor);

    // Extraer el obligado solidario de la estructura
    const obligado = jointObligor.obligadoSolidario || {};
    // El ID correcto está en el wrapper, no en el obligadoSolidario
    const clientId = jointObligor._id || "";

    console.log("[loadFisicJointObligorForEdit] Extracted obligado:", obligado);
    console.log("[loadFisicJointObligorForEdit] ClientId:", clientId);
    console.log("[loadFisicJointObligorForEdit] WorkData:", obligado.workData);
    console.log(
      "[loadFisicJointObligorForEdit] References:",
      obligado.references,
    );

    set((state) => ({
      data: {
        ...state.data,
        jointObligorType: enumJointObligorType.FISIC,
        fisicJointObligor: {
          transactionId: "",
          prospectId: "",
          obligadoSolidarioData: [
            {
              clientId: clientId,
              basicData: {
                name: obligado.name || "",
                surename: obligado.surename || "",
                email: obligado.email || "",
                nationality: obligado.nationality || "",
                localPhone: obligado.localPhone || "",
                phone: obligado.phone || "",
                rfc: obligado.rfc || "",
                typeOfId: obligado.typeOfId || "",
                readerCredential: obligado.readerCredential || "",
                proofAddress: obligado.proofAddress || "",
                immigrationDocument: obligado.immigrationDocument || "",
              },
              numberOfOccupants: obligado.numberOfOccupants || 0,
              numberOfAdults: obligado.numberOfAdults || 0,
              maritalStatus: obligado.maritalStatus || "SINGLE",
              spouse: obligado.spouse
                ? {
                    name: obligado.spouse.name || "",
                    surename: obligado.spouse.surename || "",
                    email: obligado.spouse.email || "",
                    marriageCertificate:
                      obligado.spouse.marriageCertificate || "",
                    workData: {
                      companyPhone:
                        obligado.spouse.workData?.companyPhone || "",
                      occupancy: obligado.spouse.workData?.occupancy || "",
                    },
                    rfc: obligado.spouse.rfc || "",
                    cellPhone: obligado.spouse.cellPhone || "",
                  }
                : {
                    name: "",
                    surename: "",
                    email: "",
                    marriageCertificate: "",
                    workData: {
                      companyPhone: "",
                      occupancy: "",
                    },
                    rfc: "",
                    cellPhone: "",
                  },
              rfcWithKey: obligado.rfcWithKey || "",
              workData: obligado.workData
                ? {
                    occupation: obligado.workData.occupation || "",
                    position: obligado.workData.position || "",
                    companyName: obligado.workData.companyName || "",
                    companyPhone: obligado.workData.companyPhone || "",
                    jobSeniority: obligado.workData.jobSeniority || "",
                    monthlyIncome: obligado.workData.monthlyIncome || 0,
                    incomeStatements: obligado.workData.incomeStatements || [],
                    antiquity: obligado.workData.antiquity || "",
                  }
                : {
                    occupation: "",
                    position: "",
                    companyName: "",
                    companyPhone: "",
                    jobSeniority: "",
                    monthlyIncome: 0,
                    incomeStatements: [],
                    antiquity: "",
                  },
              references: obligado.references || [],
              lastOwner: obligado.lastOwner
                ? {
                    name: obligado.lastOwner.name || "",
                    phone: obligado.lastOwner.phone || "",
                    timeOfRentInActualProperty:
                      obligado.lastOwner.timeOfRentInActualProperty || "",
                  }
                : {
                    name: "",
                    phone: "",
                    timeOfRentInActualProperty: "",
                  },
            },
          ],
        },
      },
    }));

    console.log("[loadFisicJointObligorForEdit] Data loaded into store");
  },

  loadMoralJointObligorForEdit: (jointObligor: any) => {
    console.log("[loadMoralJointObligorForEdit] Loading data:", jointObligor);

    // Extraer el obligado solidario de la estructura
    const obligado = jointObligor.obligadoSolidario || {};
    // El ID correcto está en el wrapper, no en el obligadoSolidario
    const clientId = jointObligor._id || "";

    set((state) => ({
      data: {
        ...state.data,
        jointObligorType: enumJointObligorType.MORAL,
        moralJointObligor: {
          transactionId: "",
          prospectId: "",
          obligadoSolidarioData: [
            {
              clientId: clientId,
              basicData: {
                legalName: obligado.legalName || "",
                commercialName: "", // No disponible en el schema
                rfc: obligado.rfc || "",
                constitutionDate: "", // No disponible en el schema
                giro: "", // No disponible en el schema
              },
              primaryContact: {
                // No disponible en el schema, usar valores vacíos
                name: "",
                surename: "",
                email: "",
                phone: "",
                position: "",
              },
              address: obligado.address
                ? {
                    street: obligado.address.street || "",
                    number: obligado.address.number || "",
                    interior: obligado.address.interior || "",
                    neighbor: obligado.address.neighbor || "",
                    zip: obligado.address.zip || "",
                    province: obligado.address.province || "",
                    city: obligado.address.city || "",
                    state: obligado.address.state || "",
                    country: obligado.address.country || "",
                  }
                : {
                    street: "",
                    number: "",
                    interior: "",
                    neighbor: "",
                    zip: "",
                    province: "",
                    city: "",
                    state: "",
                    country: "",
                  },
              representatives: obligado.representatives
                ? obligado.representatives.map((rep: any) => ({
                    name: rep.name || "",
                    surename: rep.surename || "",
                    rfc: rep.rfc || "",
                    email: "", // No disponible en el schema
                    phone: "", // No disponible en el schema
                    position: "", // No disponible en el schema
                  }))
                : [],
              documents: {
                representativeIdDocument:
                  obligado.representativeIdDocument || "",
                articlesOfIncorporation: obligado.articlesOfIncorporation || "",
                powerOfAttorney: obligado.powerOfAttorney || "",
                rfcDocument: obligado.rfcDocument || "",
                solvencyProofs: obligado.solvencyProofs || [],
                proofAddress: "", // No disponible en el schema
              },
              references: obligado.references
                ? obligado.references.map((ref: any) => ({
                    companyName: ref.legalName || "", // Mapear legalName a companyName
                    contactName: ref.name || "", // Mapear name a contactName
                    phone: ref.phone || "",
                    email: "", // No disponible en el schema
                    relationship: "", // No disponible en el schema (timeOfRelation existe pero es diferente)
                  }))
                : [],
            },
          ],
        },
      },
    }));
  },
}));
