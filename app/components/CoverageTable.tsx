import { ReactNode } from "react";
import { AtIcon, AtTypographic } from "~/lib/atomic";

interface CoverageItem {
  section: string;
  customName?: string;
  benefit: string;
  rBlue: boolean;
  rSilver: boolean;
  rBlack: boolean;
  special?: ReactNode;
}

const coverageData: CoverageItem[] = [
  {
    section: "Investigación",
    benefit: "Investigación del inquilino",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Investigación",
    benefit: "Investigación del fiador y del inmueble en garantía",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Elaboración del contrato",
    benefit: "Elaboración de contrato de arrendamiento",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Elaboración del contrato",
    benefit: "Firma en oficinas de RG",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Elaboración del contrato",
    benefit: "Firma digital",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Elaboración del contrato",
    benefit: "Personalización de contrato (Clausulas Especiales)",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Elaboración del contrato",
    benefit: "Firma a domicilio *",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Asesoria legal durante todo el arrendamiento",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit:
      "Servicio de cobranza e intervención en caso de incumplimiento de contrato",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Juicio de recuperación del inmueble",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Juicio por abandono",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Acta de entrega",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Honorarios de abogados y arbitros",
    rBlue: true,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Juicio de terminación por vencimiento de contrato",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Presencia de un abogado en la recepción del inmueble*",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Durante el arrendamiento",
    benefit: "Juicio de recuperaciónde rentas y servicios**",
    rBlue: false,
    rSilver: true,
    rBlack: true,
  },
  {
    section: "Seguros",
    customName: "Seguros (Add - on)",
    benefit: "Seguro de daños físicos al inmueble (paquete)",
    rBlue: true,
    rSilver: true,
    rBlack: true,
    special: (
      <AtIcon
        library="iconify"
        name="material-symbols:add-circle-outline-rounded"
        size={11}
        color="neutral1"
        colorSource="text-color"
      />
    ),
  },
  {
    section: "Seguros",
    customName: "Seguro incluido en el plan",
    benefit: "Seguro de rentas caídas (Fidenza)",
    rBlue: false,
    rSilver: false,
    rBlack: true,
  },
];

const CoverageTable = () => {
  const groupedData = coverageData.reduce((acc, item) => {
    if (!acc[item.section]) {
      acc[item.section] = [];
    }
    acc[item.section].push(item);
    return acc;
  }, {} as Record<string, CoverageItem[]>);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-row items-center gap-8 bg-transparent px-4 py-2 rounded-lg">
        <AtTypographic level="span" color="neutral2">
          {`Leyenda:`}
        </AtTypographic>
        <AtTypographic level="span" color="neutral2">
          {`● Incluiye`}
        </AtTypographic>
        <AtTypographic level="span" color="neutral2">
          {`- No incluye`}
        </AtTypographic>
        <AtTypographic level="span" color="neutral2" className="flex items-center gap-1">
          <AtIcon
            library="iconify"
            name="material-symbols:add-circle-outline-rounded"
            size={11}
            color="neutral1"
            colorSource="text-color"
          />
          {` Opcional (Add-on en calculadora)`}
        </AtTypographic>
      </div>

      <div className="flex flex-col w-full overflow-hidden">
        <div className="bg-light-neutral11 mr-5 rounded-lg">
          <div className="flex font-bold text-light-neutral1 text-base">
            <div className="px-4 py-3 w-[270px]">Sección</div>
            <div className="flex-1 px-4 py-3">Beneficio</div>
            <div className="px-4 py-3 w-[100px] text-light-blue3 text-center">
              R Blue
            </div>
            <div className="px-4 py-3 w-[100px] text-light-purple1 text-center">
              R Silver
            </div>
            <div className="px-4 py-3 w-[100px] text-light-neutral1 text-center">
              R Black
            </div>
          </div>
        </div>

        <div className="max-h-[440px] overflow-y-auto custom-scrollbar">
          {Object.entries(groupedData).map(([section, items], sectionIndex) => (
            <div
              key={section}
              className={`mt-2 mr-2 rounded-lg ${
                sectionIndex % 2 === 0
                  ? "bg-light-neutral9"
                  : "bg-light-neutral11"
              }`}
            >
              {items.map((item, itemIndex) => (
                <div key={`${section}-${itemIndex}`} className="flex">
                  <div className="px-4 py-3 border-light-neutral7 w-[270px]">
                    {(item.customName || itemIndex === 0) && (
                      <AtTypographic level="span" color="neutral1">
                        {item.customName ? item.customName : item.section}
                      </AtTypographic>
                    )}
                  </div>
                  <div className="flex-1 px-4 py-3 border-light-neutral7">
                    <AtTypographic level="span" color="neutral2">
                      {item.benefit}
                    </AtTypographic>
                  </div>
                  <div className="flex justify-center items-center px-4 py-3 border-light-neutral7 w-[100px]">
                    <span className="font-normal text-light-neutral1 text-base">
                      {item.special ? item.special : item.rBlue ? "●" : "-"}
                    </span>
                  </div>
                  <div className="flex justify-center items-center px-4 py-3 border-light-neutral7 w-[100px]">
                    <span className="font-normal text-light-neutral1 text-base">
                      {item.special ? item.special : item.rSilver ? "●" : "-"}
                    </span>
                  </div>
                  <div className="flex justify-center items-center px-4 py-3 w-[100px]">
                    <span className="font-normal text-light-neutral1 text-base">
                      {item.special ? item.special : item.rBlack ? "●" : "-"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoverageTable;
