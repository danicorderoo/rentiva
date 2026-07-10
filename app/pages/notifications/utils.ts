import { TabsCustom } from "./@types";
import { typesNotificationsEnum } from "~/utils";

export const simpleTabs2: TabsCustom[] = [
  { key: typesNotificationsEnum.UNREAD, title: "Sin leer" },
  { key: typesNotificationsEnum.READ, title: "Leídas" },
  { key: typesNotificationsEnum.ARCHIVED, title: "Archivado" },
];
