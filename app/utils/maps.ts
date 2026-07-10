import { PlansEnum } from "~/pages/calculator/@types";

export const planNameMapping: Record<string, string> = {
  [PlansEnum.BLUE]: "R Blue",
  [PlansEnum.SILVER]: "R Silver",
  [PlansEnum.BLACK]: "R Black + Seguro de renta",
};

export const planDescriptionsMapping: Record<string, string> = {
  [PlansEnum.BLUE]:
    "Versión esencial para operaciones simples o rentas más bajas, con cobertura básica.",
  [PlansEnum.SILVER]:
    "Cobertura jurídica integral para proteger al propietario y la renta mes a mes.",
  [PlansEnum.BLACK]:
    "Incluye póliza jurídica Rentiva + Seguro de rentas con Fidenza para blindar tus ingresos.",
};
