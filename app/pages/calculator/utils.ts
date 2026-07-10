import { Status } from "~/api/cotizacion/types";
import { Plans, TabsCustom } from "./@types";
import { Color } from "~/lib/@types";

export const getUpdatedTabs = (num: number) => {
  return [
    {
      key: "comisiones",
      title: "Lista de cotizaciones",
      number: num,
    },
  ];
};

export const simpleTabs2: TabsCustom[] = [
  { key: Status.ACTIVE, title: "Cotizaciones enviadas" },
  { key: Status.IN_TRANSACTION, title: "Cotizaciones guardadas" },
  { key: Status.ARCHIVED, title: "Archivadas" },
];

export const statusConfig: Record<
  Plans,
  { label: string; color: Color; tailwindClass?: string }
> = {
  R_BLUE: {
    label: "R Blue",
    color: Color.Blue4,
    tailwindClass: "bg-light-blue4",
  },
  R_SILVER: {
    label: "R Silver",
    color: Color.Neutral3,
    tailwindClass: "bg-light-purple2",
  },
  R_BLACK: {
    label: "R Black",
    color: Color.Neutral1,
    tailwindClass: "bg-light-fbRed3",
  },
};
