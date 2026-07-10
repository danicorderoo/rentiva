/* eslint-disable @typescript-eslint/no-explicit-any */
// Prospectos (inquilinos) ligados a las operaciones seed, con fiador y
// obligado solidario donde el estado de la operación lo amerita.
const DOC = "/images/demo-document.svg";

function makeFisicProspect(opts: {
  n: number;
  name: string;
  surename: string;
  email: string;
  monthlyIncome: number;
}): any {
  return {
    __typename: "FisicProspect",
    _id: `demo-prospect-person-${opts.n}`,
    name: opts.name,
    surename: opts.surename,
    email: opts.email,
    phone: `+5255${String(67890000 + opts.n * 219)}`,
    localPhone: null,
    birthday: `199${opts.n % 10}-0${(opts.n % 8) + 1}-2${opts.n % 8}`,
    age: 28 + opts.n,
    rfc: `XAXX0101${String(30000 + opts.n * 13).slice(0, 5)}`,
    typeOfId: "INE",
    nationality: "Mexicana",
    readerCredential: DOC,
    proofAddress: DOC,
    maritalStatus: opts.n % 2 === 0 ? "MARRIED" : "SINGLE",
    numberOfOccupants: 2 + (opts.n % 2),
    numberOfAdults: 2,
    kinship: "Pareja",
    relationshipToApplicant: null,
    workData: {
      occupation: ["Diseñadora UX", "Ingeniero de software", "Contadora", "Médico"][opts.n % 4],
      position: "Senior",
      companyName: ["Estudio Nébula", "Datalia Systems", "Despacho Arce", "Clínica del Parque"][opts.n % 4],
      companyPhone: "+525555443322",
      jobSeniority: `${3 + opts.n} años`,
      monthlyIncome: opts.monthlyIncome,
      antiquity: `${3 + opts.n} años`,
      incomeStatements: [
        { title: "Estado de cuenta 1", url: DOC },
        { title: "Estado de cuenta 2", url: DOC },
      ],
    },
    spouse:
      opts.n % 2 === 0
        ? {
            name: "Andrea",
            surename: "Zaldívar Cano",
            email: "andrea.zaldivar@correo-demo.mx",
            marriageCertificate: DOC,
            workData: { companyPhone: "+525555001122", occupancy: "Arquitecta" },
            rfc: "XAXX010144444",
            cellPhone: "+525567120987",
          }
        : null,
    references: [
      { name: "Mariano Quiroz", yearsKnown: 6, phone: "+525511224433", relation: "Amigo" },
      { name: "Silvia Barranco", yearsKnown: 10, phone: "+525533445566", relation: "Ex jefa" },
    ],
    lastOwner: {
      name: "Patricia Landeros",
      phone: "+525599887766",
      timeOfRentInActualProperty: "3 años",
    },
  };
}

function makeGuarantor(n: number): any {
  return {
    _id: `demo-guarantor-${n}`,
    missingFields: [],
    prospectGuarantorType: "FISIC",
    isCompletedInformation: true,
    prospectGuarantor: {
      __typename: "FisicGuarantor",
      _id: `demo-guarantor-person-${n}`,
      isSolidary: false,
      name: "Braulio",
      surename: "Cedillo Márquez",
      email: "braulio.cedillo@correo-demo.mx",
      nationality: "Mexicana",
      localPhone: null,
      phone: "+525544332211",
      rfc: "XAXX010155555",
      typeOfId: "INE",
      spouse: null,
      maritalStatus: "SINGLE",
      address: {
        street: "Calle Filosofía y Letras",
        number: "88",
        interior: null,
        neighbor: "Copilco Universidad",
        zip: "04360",
        province: "Coyoacán",
        city: "Ciudad de México",
        state: "CDMX",
        country: "México",
      },
    },
    propiedad: {
      id: `demo-guarantee-prop-${n}`,
      propertyId: `demo-guarantee-prop-${n}`,
      property: {
        id: `demo-guarantee-prop-${n}`,
        type: "HOUSE",
        street: "Calle Filosofía y Letras 88",
        interiorNumber: null,
        postalCode: "04360",
        neighborhood: "Copilco Universidad",
        district: "Coyoacán",
        state: "CDMX",
        area: 140,
        rol: null,
        isInTransaction: false,
        rooms: 3,
        bathrooms: 2,
        gasType: "LP",
        independentServiceRoom: false,
        serviceProofFile: DOC,
        addressProofFile: DOC,
        availability: "OWNED",
        owner: `demo-guarantor-person-${n}`,
        ownerType: "Guarantor",
        createdAt: new Date(Date.now() - 100 * 864e5).toISOString(),
        updatedAt: new Date(Date.now() - 20 * 864e5).toISOString(),
      },
      status: "VERIFIED",
      hasRealFolio: true,
      realFolioNumber: `RF-${900000 + n}`,
      propertyDeedFile: DOC,
      propertyTaxFile: DOC,
      marriageCertificateFile: null,
      comments: null,
      createdAt: new Date(Date.now() - 90 * 864e5).toISOString(),
      updatedAt: new Date(Date.now() - 20 * 864e5).toISOString(),
    },
  };
}

function makeObligado(n: number): any {
  return {
    _id: `demo-obligado-${n}`,
    missingFields: [],
    obligadoSolidarioType: "FISIC",
    isCompletedInformation: true,
    obligadoSolidario: makeFisicProspect({
      n: n + 20,
      name: "Tamara",
      surename: "Espindola Vega",
      email: "tamara.espindola@correo-demo.mx",
      monthlyIncome: 52000,
    }),
  };
}

interface SeedProspectOptions {
  n: number;
  txN: number;
  name: string;
  surename: string;
  email: string;
  monthlyIncome: number;
  complete?: boolean;
  withGuarantor?: boolean;
  withObligado?: boolean;
  operationState?: string;
}

export function makeSeedProspect(opts: SeedProspectOptions): any {
  return {
    _id: `demo-prospect-${opts.n}`,
    transaction: `demo-tx-${opts.txN}`,
    editable: !opts.complete,
    prospectType: "FISIC",
    missingFields: opts.complete ? [] : ["workData.monthlyIncome"],
    isCompletedInformation: Boolean(opts.complete),
    operationState: opts.operationState ?? "IN_PROGRESS",
    prospect: makeFisicProspect(opts),
    guarantor: opts.withGuarantor ? makeGuarantor(opts.n) : null,
    obligadosSolidarios: opts.withObligado ? [makeObligado(opts.n)] : [],
  };
}

export function seedProspects(): any[] {
  return [
    makeSeedProspect({
      n: 1,
      txN: 1,
      name: "Julieta",
      surename: "Cordero Sanz",
      email: "julieta.cordero@correo-demo.mx",
      monthlyIncome: 58000,
      complete: true,
      withGuarantor: true,
      operationState: "APPROVED",
    }),
    makeSeedProspect({
      n: 2,
      txN: 2,
      name: "Mateo",
      surename: "Zambrano Leal",
      email: "mateo.zambrano@correo-demo.mx",
      monthlyIncome: 95000,
      complete: true,
      withObligado: true,
      operationState: "APPROVED",
    }),
    makeSeedProspect({
      n: 3,
      txN: 3,
      name: "Camila",
      surename: "Perales Soto",
      email: "camila.perales@correo-demo.mx",
      monthlyIncome: 41000,
      complete: true,
      withGuarantor: true,
      operationState: "APPROVED",
    }),
    makeSeedProspect({
      n: 4,
      txN: 4,
      name: "Bruno",
      surename: "Alcaraz Mena",
      email: "bruno.alcaraz@correo-demo.mx",
      monthlyIncome: 36000,
      complete: true,
      operationState: "IN_SIGNATURE",
    }),
    makeSeedProspect({
      n: 5,
      txN: 5,
      name: "Daniela",
      surename: "Roldán Nava",
      email: "daniela.roldan@correo-demo.mx",
      monthlyIncome: 74000,
      complete: false,
      operationState: "IN_RESEARCH",
    }),
  ];
}
