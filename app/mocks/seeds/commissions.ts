/* eslint-disable @typescript-eslint/no-explicit-any */
// Comisiones ficticias repartidas en los últimos meses (alimenta Finanzas
// y las gráficas de comisión mensual).

interface SeedComOptions {
  n: number;
  txN: number;
  internalId: string;
  landlordName: string;
  landlordSurename: string;
  street: string;
  amount: number;
  monthsAgo: number;
  day: number;
  status: "PENDING" | "AVAILABLE" | "PAID";
}

function makeCommission(opts: SeedComOptions): any {
  const fecha = new Date();
  fecha.setMonth(fecha.getMonth() - opts.monthsAgo);
  fecha.setDate(opts.day);

  return {
    _id: `demo-com-${opts.n}`,
    origin: "POLICY",
    action: "EMISSION",
    amountCommission: opts.amount,
    status: opts.status,
    fecha: fecha.toISOString(),
    comissionPayout: opts.status === "PAID" ? fecha.toISOString() : null,
    transaction: {
      id: `demo-tx-${opts.txN}`,
      internalId: opts.internalId,
      rental: {
        _id: `demo-property-${opts.txN}`,
        name: `Inmueble ${opts.street}`,
        address: {
          street: opts.street,
          number: String(40 + opts.txN * 7),
          interior: null,
          neighbor: "Del Valle Centro",
          zip: "03100",
          province: "Benito Juárez",
          city: "Ciudad de México",
          state: "CDMX",
          country: "México",
        },
      },
      landlord: {
        __typename: "LandlordFisic",
        _id: `demo-owner-${opts.txN}`,
        name: opts.landlordName,
        surename: opts.landlordSurename,
      },
    },
  };
}

export function seedCommissions(): any[] {
  const rows: SeedComOptions[] = [
    { n: 1, txN: 1, internalId: "OP-1041", landlordName: "Rodrigo", landlordSurename: "Manzanares Villa", street: "Av. Coyoacán", amount: 1850, monthsAgo: 6, day: 18, status: "PAID" },
    { n: 2, txN: 2, internalId: "OP-1042", landlordName: "Lucía", landlordSurename: "Serrato Ibáñez", street: "Cerrada de los Nogales", amount: 3200, monthsAgo: 4, day: 9, status: "PAID" },
    { n: 3, txN: 8, internalId: "OP-1048", landlordName: "Carolina", landlordSurename: "Mireles Ocampo", street: "Av. Revolución", amount: 4500, monthsAgo: 4, day: 26, status: "PAID" },
    { n: 4, txN: 2, internalId: "OP-1042", landlordName: "Lucía", landlordSurename: "Serrato Ibáñez", street: "Cerrada de los Nogales", amount: 1600, monthsAgo: 3, day: 14, status: "PAID" },
    { n: 5, txN: 1, internalId: "OP-1041", landlordName: "Rodrigo", landlordSurename: "Manzanares Villa", street: "Av. Coyoacán", amount: 925, monthsAgo: 2, day: 5, status: "AVAILABLE" },
    { n: 6, txN: 3, internalId: "OP-1043", landlordName: "Héctor", landlordSurename: "Palomares Rico", street: "Calle Amores", amount: 1420, monthsAgo: 1, day: 22, status: "AVAILABLE" },
    { n: 7, txN: 8, internalId: "OP-1048", landlordName: "Carolina", landlordSurename: "Mireles Ocampo", street: "Av. Revolución", amount: 2250, monthsAgo: 1, day: 28, status: "AVAILABLE" },
    { n: 8, txN: 4, internalId: "OP-1044", landlordName: "Renata", landlordSurename: "Olivares Duarte", street: "Av. Popocatépetl", amount: 1180, monthsAgo: 0, day: 3, status: "PENDING" },
    { n: 9, txN: 5, internalId: "OP-1045", landlordName: "Emilio", landlordSurename: "Cifuentes Lara", street: "Calle Cholula", amount: 2650, monthsAgo: 0, day: 6, status: "PENDING" },
  ];
  return rows.map(makeCommission);
}
