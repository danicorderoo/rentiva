import { user } from "../dashboard/utils";

import {
  Clients,
  OperationsProps,
  StatusProperty,
  TabsCustom,
  TabsNumberCustom,
} from "./@types";

const allStatuses: StatusProperty[] = ["completadas", "pendientes"];

// Función para obtener un elemento aleatorio de un array
const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

// Función para generar un cliente con valores aleatorios
const generateRandomClient = (id: string): OperationsProps => {
  return {
    id,
    id_orden: "RG - GE - 55",
    name: "Ana Sofía Fraire Gómez",
    inmueble: {
      direction: "Primera Bodega",
      title: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    comition: "$500,000.00",
    date: "12/04/2025",
    status: getRandomElement(allStatuses),
  };
};

export const randomClients: OperationsProps[] = Array.from(
  { length: 50 },
  (_, i) => generateRandomClient((i + 1).toString()),
);

export const getUpdatedTabs = (clients: OperationsProps[]) => {
  return [
    {
      key: "comisiones",
      title: "Comisiones generadas",
      number: clients.length || 0,
    },
  ];
};

export const simpleTabs1: TabsNumberCustom[] = getUpdatedTabs(randomClients);

export const simpleTabs2: TabsCustom[] = [
  { key: "pendientes", title: "Pendientes por retirar" },
  { key: "completadas", title: "Completadas" },
];
