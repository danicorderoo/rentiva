import { Colaborators, TabsCustom } from "./@types";

import { RolEnum } from "~/api/collaborators/types";

export const getUpdatedTabs = (clients: Colaborators[]) => {
  return [
    {
      key: "colaborators",
      title: "Colaboradores",
      number: clients.length || 0,
    },
  ];
};

export const simpleTabs2: TabsCustom[] = [
  { key: RolEnum.ADVISER, title: "Asesores" },
  { key: RolEnum.MANAGER, title: "Gerentes" },
];
