/* eslint-disable @typescript-eslint/no-explicit-any */
// Clientes (propietarios de cartera) ficticios.
const DOC = "/images/demo-document.svg";

interface SeedClientOptions {
  n: number;
  name: string;
  surename: string;
  email: string;
  city: string;
  state: string;
  zip: string;
  neighbor: string;
  street: string;
  properties?: number;
}

function makeClientProperty(clientN: number, i: number): any {
  const id = `demo-client-prop-${clientN}-${i}`;
  return {
    id,
    _id: id,
    type: i % 2 === 0 ? "APARTMENT" : "HOUSE",
    street: `Calle Ficticia ${clientN * 10 + i}`,
    interiorNumber: null,
    postalCode: "03100",
    neighborhood: "Del Valle Centro",
    district: "Benito Juárez",
    state: "CDMX",
    area: 70 + i * 15,
    rooms: 2,
    bathrooms: 1,
    gasType: "NATURAL",
    independentServiceRoom: false,
    serviceProofFile: DOC,
    availability: i === 0 ? "RENTED" : "AVAILABLE",
    owner: `demo-client-${clientN}`,
    ownerType: "Client",
    rol: null,
    isInTransaction: i === 0,
    createdAt: new Date(Date.now() - 200 * 864e5).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 864e5).toISOString(),
  };
}

function makeClient(opts: SeedClientOptions): any {
  const id = `demo-client-${opts.n}`;
  const numberOfProperties = opts.properties ?? 1;
  return {
    id,
    _id: id,
    name: opts.name,
    surename: opts.surename,
    email: opts.email,
    phone: `+5255${String(41230000 + opts.n * 173)}`,
    localPhone: null,
    birthday: `19${70 + opts.n}-0${(opts.n % 8) + 1}-1${opts.n % 9}`,
    age: 35 + opts.n,
    nationality: "Mexicana",
    readerCredential: DOC,
    proofAddress: DOC,
    maritalStatus: opts.n % 2 === 0 ? "MARRIED" : "SINGLE",
    rfc: `XAXX0101${String(10000 + opts.n * 7).slice(0, 5)}`,
    note: null,
    role: "OWNER",
    clientStatus: "ACTIVE",
    collaborators: [],
    numberOfProperties,
    properties: Array.from({ length: numberOfProperties }, (_, i) =>
      makeClientProperty(opts.n, i),
    ),
    address: {
      street: opts.street,
      number: String(100 + opts.n * 11),
      interior: null,
      neighbor: opts.neighbor,
      zip: opts.zip,
      province: opts.neighbor,
      city: opts.city,
      state: opts.state,
      country: "México",
    },
    createdAt: new Date(Date.now() - (300 - opts.n * 20) * 864e5).toISOString(),
    updatedAt: new Date(Date.now() - opts.n * 5 * 864e5).toISOString(),
  };
}

export function seedClients(): any[] {
  const rows: SeedClientOptions[] = [
    { n: 1, name: "Rodrigo", surename: "Manzanares Villa", email: "rodrigo.manzanares@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "03100", neighbor: "Del Valle Centro", street: "Av. Coyoacán", properties: 2 },
    { n: 2, name: "Lucía", surename: "Serrato Ibáñez", email: "lucia.serrato@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "01030", neighbor: "Florida", street: "Cerrada de los Nogales", properties: 3 },
    { n: 3, name: "Héctor", surename: "Palomares Rico", email: "hector.palomares@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "03103", neighbor: "Del Valle Norte", street: "Calle Amores" },
    { n: 4, name: "Renata", surename: "Olivares Duarte", email: "renata.olivares@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "03300", neighbor: "Portales Sur", street: "Av. Popocatépetl" },
    { n: 5, name: "Emilio", surename: "Cifuentes Lara", email: "emilio.cifuentes@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "06100", neighbor: "Hipódromo", street: "Calle Cholula", properties: 2 },
    { n: 6, name: "Fernanda", surename: "Bracamontes Gil", email: "fernanda.bracamontes@correo-demo.mx", city: "Guadalajara", state: "Jalisco", zip: "44600", neighbor: "Ladrón de Guevara", street: "Av. México" },
    { n: 7, name: "Iván", surename: "Regalado Peña", email: "ivan.regalado@correo-demo.mx", city: "Monterrey", state: "Nuevo León", zip: "64710", neighbor: "Tecnológico", street: "Calle Junco de la Vega" },
    { n: 8, name: "Carolina", surename: "Mireles Ocampo", email: "carolina.mireles@correo-demo.mx", city: "Ciudad de México", state: "CDMX", zip: "01000", neighbor: "San Ángel", street: "Av. Revolución", properties: 2 },
  ];
  return rows.map(makeClient);
}
