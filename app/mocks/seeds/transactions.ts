/* eslint-disable @typescript-eslint/no-explicit-any */
// Operaciones (pólizas de garantía de renta) ficticias en distintos estados
// del pipeline para que listado, detalle, dashboard y PDFs tengan material.
import { DEMO_WORKSPACE_ID } from "./index";

interface SeedTxOptions {
  n: number;
  status: string;
  ownerName: string;
  ownerSurename: string;
  ownerEmail: string;
  street: string;
  neighborhood: string;
  district: string;
  postalCode: string;
  rent: number;
  monthsAgo: number;
  enFirma?: boolean;
  contratoFirmado?: string | null;
  contratoArrendamiento?: string | null;
  pendingPayment?: boolean;
}

const DOC = "/images/demo-document.svg";

function isoMonthsAgo(months: number, day = 12): string {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  date.setDate(day);
  return date.toISOString();
}

function makeAddress(opts: SeedTxOptions) {
  return {
    street: opts.street,
    interior: null,
    externalNumber: String(40 + opts.n * 7),
    interiorNumber: null,
    zip: opts.postalCode,
    neighbor: opts.neighborhood,
    province: opts.district,
    city: "Ciudad de México",
    state: "CDMX",
    country: "México",
    territorialUnit: opts.district,
  };
}

function makeProperty(opts: SeedTxOptions) {
  return {
    id: `demo-property-${opts.n}`,
    _id: `demo-property-${opts.n}`,
    street: `${opts.street} ${40 + opts.n * 7}`,
    interiorNumber: opts.n % 3 === 0 ? `${opts.n}A` : null,
    postalCode: opts.postalCode,
    neighborhood: opts.neighborhood,
    district: opts.district,
    state: "CDMX",
    territorialDemarcation: opts.district,
    area: 65 + opts.n * 9,
    rooms: 1 + (opts.n % 3),
    bathrooms: 1 + (opts.n % 2),
    gasType: opts.n % 2 === 0 ? "NATURAL" : "LP",
    independentServiceRoom: opts.n % 4 === 0,
    serviceProofFile: DOC,
    availability: "RENTED",
    owner: `demo-owner-${opts.n}`,
    ownerType: "Client",
    type: opts.n % 3 === 0 ? "HOUSE" : "APARTMENT",
    rol: null,
    isInTransaction: true,
    createdAt: isoMonthsAgo(opts.monthsAgo + 1),
    updatedAt: isoMonthsAgo(opts.monthsAgo),
  };
}

export function makeSeedTransaction(opts: SeedTxOptions): any {
  const createdAt = isoMonthsAgo(opts.monthsAgo);
  const isActiveLike = ["ACTIVE", "SIGNED", "RENEWAL_PENDING"].includes(
    opts.status,
  );

  return {
    id: `demo-tx-${opts.n}`,
    _id: `demo-tx-${opts.n}`,
    internalId: `OP-${String(1040 + opts.n)}`,
    type: "LEGAL_POLICIES",
    status: opts.status,
    workSpaceId: DEMO_WORKSPACE_ID,
    owner: {
      _id: `demo-owner-${opts.n}`,
      ownerType: "CLIENT",
      bankDetails: {
        CLABE: `01218000123456${String(7800 + opts.n)}`,
        bankName: "Banco Demo",
        beneficiary: `${opts.ownerName} ${opts.ownerSurename}`,
        invoice: null,
        name: "Cuenta de depósito",
        accountNumber: String(22000000 + opts.n * 37),
      },
      owner: {
        __typename: "FisicOwner",
        name: opts.ownerName,
        surename: opts.ownerSurename,
        email: opts.ownerEmail,
        nationality: "Mexicana",
        localPhone: null,
        phone: `+5255${String(23450000 + opts.n * 111)}`,
        address: makeAddress(opts),
        territorialUnit: opts.district,
      },
      coOwners: [],
    },
    leaseDetails: {
      startDate: isoMonthsAgo(opts.monthsAgo - 1, 1),
      durationInMonths: 12,
      monthlyRent: opts.rent,
      amount: opts.rent,
      pendingFormStep: false,
      securityDeposit: {
        isRequired: true,
        amount: opts.rent,
        additional: false,
      },
      propertyUse: "RESIDENTIAL",
      specificUse: "Casa habitación",
      customClauses: {
        lateFees: true,
        monthlyPercentage: 2.5,
        maintenanceFeeIncluded: opts.n % 2 === 0,
        maintenanceAmount: opts.n % 2 === 0 ? 800 : null,
        useOfCommonAreas: true,
        parking: opts.n % 2 === 0,
        parkingSpaceNumber: opts.n % 2 === 0 ? String(opts.n) : null,
        noParkingNumber: null,
        petsAllowed: opts.n % 3 === 0,
        attachInventory: true,
        otherSpecifications: null,
      },
    },
    payments: [
      {
        status: opts.pendingPayment ? "PENDING" : "PAID",
        typeOfPayment: "POLICY",
        amount: Math.round(opts.rent * 0.35),
        rol: "OWNER",
      },
    ],
    transactionInvoice: null,
    pendingPayment: Boolean(opts.pendingPayment),
    paymentStatusTransaction: opts.pendingPayment ? "PENDING" : "PAID",
    pagoIdTransaction: null,
    pagoLinkTransaction: null,
    contratoArrendamiento:
      opts.contratoArrendamiento !== undefined
        ? opts.contratoArrendamiento
        : isActiveLike
          ? DOC
          : null,
    certificadoCobertura: isActiveLike ? DOC : null,
    contratoFirmado:
      opts.contratoFirmado !== undefined
        ? opts.contratoFirmado
        : opts.status === "ACTIVE" || opts.status === "SIGNED"
          ? DOC
          : null,
    enFirma: Boolean(opts.enFirma),
    interesMoratorio: true,
    porcentajeInteres: 2.5,
    hasReadContract: isActiveLike,
    stateWarranty: isActiveLike ? "VIGENTE" : null,
    stateSignature: opts.status === "SIGNED" || opts.status === "ACTIVE"
      ? "FIRMADO"
      : opts.enFirma
        ? "EN_FIRMA"
        : null,
    startDate: isoMonthsAgo(opts.monthsAgo - 1, 1),
    contractLength: 12,
    addTax: true,
    rentalProperty: makeProperty(opts),
    collaborators: [],
    formStatus: {
      incompleteStep: null,
      index: 6,
      pendingFormStep: false,
    },
    product: {
      id: "demo-product-plus",
      name: "Protección Total",
      description: "Póliza jurídica con cobertura de rentas",
    },
    asertaCase: null,
    prospects: [],
    createdAt,
    updatedAt: isoMonthsAgo(Math.max(opts.monthsAgo - 1, 0)),
  };
}

export function seedTransactions(): any[] {
  const rows: SeedTxOptions[] = [
    {
      n: 1,
      status: "ACTIVE",
      ownerName: "Rodrigo",
      ownerSurename: "Manzanares Villa",
      ownerEmail: "rodrigo.manzanares@correo-demo.mx",
      street: "Av. Coyoacán",
      neighborhood: "Del Valle Centro",
      district: "Benito Juárez",
      postalCode: "03100",
      rent: 18500,
      monthsAgo: 7,
    },
    {
      n: 2,
      status: "ACTIVE",
      ownerName: "Lucía",
      ownerSurename: "Serrato Ibáñez",
      ownerEmail: "lucia.serrato@correo-demo.mx",
      street: "Cerrada de los Nogales",
      neighborhood: "Florida",
      district: "Álvaro Obregón",
      postalCode: "01030",
      rent: 32000,
      monthsAgo: 5,
    },
    {
      n: 3,
      status: "SIGNED",
      ownerName: "Héctor",
      ownerSurename: "Palomares Rico",
      ownerEmail: "hector.palomares@correo-demo.mx",
      street: "Calle Amores",
      neighborhood: "Del Valle Norte",
      district: "Benito Juárez",
      postalCode: "03103",
      rent: 14200,
      monthsAgo: 2,
    },
    {
      n: 4,
      status: "UNSIGNED",
      ownerName: "Renata",
      ownerSurename: "Olivares Duarte",
      ownerEmail: "renata.olivares@correo-demo.mx",
      street: "Av. Popocatépetl",
      neighborhood: "Portales Sur",
      district: "Benito Juárez",
      postalCode: "03300",
      rent: 11800,
      monthsAgo: 1,
      enFirma: true,
      contratoFirmado: null,
    },
    {
      n: 5,
      status: "RESEARCH",
      ownerName: "Emilio",
      ownerSurename: "Cifuentes Lara",
      ownerEmail: "emilio.cifuentes@correo-demo.mx",
      street: "Calle Cholula",
      neighborhood: "Hipódromo",
      district: "Cuauhtémoc",
      postalCode: "06100",
      rent: 26500,
      monthsAgo: 1,
      contratoArrendamiento: null,
    },
    {
      n: 6,
      status: "DATA",
      ownerName: "Fernanda",
      ownerSurename: "Bracamontes Gil",
      ownerEmail: "fernanda.bracamontes@correo-demo.mx",
      street: "Av. Universidad",
      neighborhood: "Narvarte Poniente",
      district: "Benito Juárez",
      postalCode: "03020",
      rent: 9800,
      monthsAgo: 0,
      pendingPayment: true,
    },
    {
      n: 7,
      status: "NEW",
      ownerName: "Iván",
      ownerSurename: "Regalado Peña",
      ownerEmail: "ivan.regalado@correo-demo.mx",
      street: "Calle Tlacoquemécatl",
      neighborhood: "Del Valle Sur",
      district: "Benito Juárez",
      postalCode: "03104",
      rent: 21000,
      monthsAgo: 0,
      pendingPayment: true,
    },
    {
      n: 8,
      status: "RENEWAL_PENDING",
      ownerName: "Carolina",
      ownerSurename: "Mireles Ocampo",
      ownerEmail: "carolina.mireles@correo-demo.mx",
      street: "Av. Revolución",
      neighborhood: "San Ángel",
      district: "Álvaro Obregón",
      postalCode: "01000",
      rent: 45000,
      monthsAgo: 12,
    },
    {
      n: 9,
      status: "EXPIRED",
      ownerName: "Gonzalo",
      ownerSurename: "Escamilla Bravo",
      ownerEmail: "gonzalo.escamilla@correo-demo.mx",
      street: "Calle Pitágoras",
      neighborhood: "Narvarte Oriente",
      district: "Benito Juárez",
      postalCode: "03023",
      rent: 8500,
      monthsAgo: 15,
    },
    {
      n: 10,
      status: "ARCHIVED",
      ownerName: "Marisol",
      ownerSurename: "Quintanilla Ríos",
      ownerEmail: "marisol.quintanilla@correo-demo.mx",
      street: "Av. División del Norte",
      neighborhood: "Portales Norte",
      district: "Benito Juárez",
      postalCode: "03303",
      rent: 12500,
      monthsAgo: 18,
    },
  ];

  return rows.map(makeSeedTransaction);
}
