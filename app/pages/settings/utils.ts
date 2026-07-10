import { ChipNotificationsProps } from "~/components/ChipNotifications";
import { TabsCustom } from "../clients/@types";

export const ChipNotificationsItemsManager: ChipNotificationsProps[] = [
  {
    key: "2",
    label: "Faltan datos en tu configuración",
    type: "warning",
    link: { label: "Nueva operación", href: "/transactions" },
    customColor: "text-light-blue4",
  },
];

export const simpleTabs1: TabsCustom[] = [
  { key: "inmobiliaria", title: "Datos inmobiliaria" },
  { key: "cuenta", title: "Cuenta" },
];
export const simpleTabs2: TabsCustom[] = [{ key: "cuenta", title: "Cuenta" }];
