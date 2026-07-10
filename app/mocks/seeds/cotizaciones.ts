/* eslint-disable @typescript-eslint/no-explicit-any */
// Cotizaciones guardadas de la calculadora, en varios estados.

export const RGP_PRODUCTS = [
  {
    id: "demo-product-blue",
    name: "Plan Esencial",
    cotizador: "R_BLUE",
  },
  {
    id: "demo-product-silver",
    name: "Plan Confianza",
    cotizador: "R_SILVER",
  },
  {
    id: "demo-product-black",
    name: "Protección Total",
    cotizador: "R_BLACK",
  },
];

interface SeedCotOptions {
  n: number;
  name: string;
  ownerName: string;
  ownerSurename: string;
  ownerEmail: string;
  rent: number;
  plan: (typeof RGP_PRODUCTS)[number];
  status: "ACTIVE" | "IN_TRANSACTION" | "ARCHIVED";
  reason?: { reason: string; note: string | null } | null;
  isRenewal?: boolean;
  propertyType?: string;
  daysAgo: number;
}

function makeCotizacion(opts: SeedCotOptions): any {
  return {
    _id: `demo-cot-${opts.n}`,
    name: opts.name,
    ownerEmail: opts.ownerEmail,
    rentalAmount: opts.rent,
    // Prima aproximada: la calculadora real usa el paquete de pricing puro;
    // aquí solo son datos guardados de ejemplo.
    amount: Math.round(opts.rent * 0.4 * 1.16),
    coverage: opts.plan,
    status: opts.status,
    typeUser: "CLIENT",
    isRenewal: Boolean(opts.isRenewal),
    propertyType: opts.propertyType ?? "HOUSE",
    reason: opts.reason
      ? {
          archivedAt: new Date(
            Date.now() - (opts.daysAgo - 2) * 864e5,
          ).toISOString(),
          note: opts.reason.note,
          reason: opts.reason.reason,
        }
      : null,
    propietario: {
      __typename: "UserCotizacion",
      _id: `demo-client-${opts.n}`,
      name: opts.ownerName,
      surename: opts.ownerSurename,
      email: opts.ownerEmail,
      phone: `+5255${String(41230000 + opts.n * 173)}`,
    },
    user: {
      _id: `demo-client-${opts.n}`,
      name: `${opts.ownerName} ${opts.ownerSurename}`,
      email: opts.ownerEmail,
      phone: `+5255${String(41230000 + opts.n * 173)}`,
    },
    createdAt: new Date(Date.now() - opts.daysAgo * 864e5).toISOString(),
    updatedAt: new Date(Date.now() - opts.daysAgo * 864e5).toISOString(),
  };
}

export function seedCotizaciones(): any[] {
  const rows: SeedCotOptions[] = [
    {
      n: 1,
      name: "Depto Del Valle — renovación",
      ownerName: "Rodrigo",
      ownerSurename: "Manzanares Villa",
      ownerEmail: "rodrigo.manzanares@correo-demo.mx",
      rent: 18500,
      plan: RGP_PRODUCTS[2],
      status: "IN_TRANSACTION",
      isRenewal: true,
      propertyType: "APARTMENT",
      daysAgo: 40,
    },
    {
      n: 2,
      name: "Casa Florida",
      ownerName: "Lucía",
      ownerSurename: "Serrato Ibáñez",
      ownerEmail: "lucia.serrato@correo-demo.mx",
      rent: 32000,
      plan: RGP_PRODUCTS[1],
      status: "ACTIVE",
      daysAgo: 12,
    },
    {
      n: 3,
      name: "Depto Amores 512",
      ownerName: "Héctor",
      ownerSurename: "Palomares Rico",
      ownerEmail: "hector.palomares@correo-demo.mx",
      rent: 14200,
      plan: RGP_PRODUCTS[0],
      status: "ACTIVE",
      propertyType: "APARTMENT",
      daysAgo: 6,
    },
    {
      n: 4,
      name: "Local Portales",
      ownerName: "Renata",
      ownerSurename: "Olivares Duarte",
      ownerEmail: "renata.olivares@correo-demo.mx",
      rent: 11800,
      plan: RGP_PRODUCTS[0],
      status: "ARCHIVED",
      reason: { reason: "VENCIDA", note: "El propietario no respondió" },
      propertyType: "COMMERCIAL",
      daysAgo: 90,
    },
    {
      n: 5,
      name: "Casa Hipódromo",
      ownerName: "Emilio",
      ownerSurename: "Cifuentes Lara",
      ownerEmail: "emilio.cifuentes@correo-demo.mx",
      rent: 26500,
      plan: RGP_PRODUCTS[2],
      status: "ACTIVE",
      daysAgo: 2,
    },
    {
      n: 6,
      name: "Depto San Ángel — renovación",
      ownerName: "Carolina",
      ownerSurename: "Mireles Ocampo",
      ownerEmail: "carolina.mireles@correo-demo.mx",
      rent: 45000,
      plan: RGP_PRODUCTS[1],
      status: "ARCHIVED",
      reason: { reason: "CONVERTIDA", note: null },
      isRenewal: true,
      propertyType: "APARTMENT",
      daysAgo: 60,
    },
  ];
  return rows.map(makeCotizacion);
}
