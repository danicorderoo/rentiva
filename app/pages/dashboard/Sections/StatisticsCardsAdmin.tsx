import { Card, CardHeader } from "@heroui/card";
import { CardIconLabel } from "~/components";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  StatusProperty,
  statusConfig,
  operationsRecentAdviser,
  simpleTabs,
} from "../utils";
import { AtTypographic, MlTable } from "~/lib/atomic";
import { Link } from "@remix-run/react";
import { MlSearchBar } from "~/lib/atomic/molecules";
import TabsFilter from "~/components/TabsFilter";
import { useState } from "react";
import { Chip } from "@heroui/chip";
import { TabsCustom } from "~/pages/clients/@types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

interface StatisticsCardsAdminProps {}

const StatisticsCardsAdmin = ({}: StatisticsCardsAdminProps) => {
  const [filteredOperations, setFilteredOperations] = useState(
    operationsRecentAdviser,
  );
  const [modeList, setModeList] = useState<"cards" | "table">("table");

  // Define simpleTabs1 locally for admin operations
  const simpleTabs1: TabsCustom[] = [
    { key: "all", title: "Todas las operaciones" },
    { key: "polizas-juridicas", title: "Pólizas jurídicas" },
    { key: "contratos-inteligentes", title: "Contratos inteligentes" },
    { key: "tramites-rpp", title: "Trámites RPP" },
  ];

  const handleFilterChange = (status: string) => {
    if (status === "all") {
      setFilteredOperations(operationsRecentAdviser);
    } else {
      setFilteredOperations(
        operationsRecentAdviser.filter((op) => op.status === status),
      );
    }
  };

  return (
    <div className="scrollbar-hidden flex xl:flex-row flex-col flex-wrap w-full overflow-auto">
      <div className="flex flex-col px-3 w-full">
        <CardIconLabel
          icon="material-symbols:assignment-outline-rounded"
          label="Operaciones recientes"
          href="/transactions"
        >
          <MlSearchBar
            buttons={[
              {
                children: "Filtros",
                color: "neutral9",
                variant: "faded",
                className: "bg-light-neutral9",
                onClick: () => {},
              },
            ]}
            iconButtons={[
              {
                icon: {
                  name: "material-symbols:page-info-outline-rounded",
                  library: "iconify",
                  color: "neutral1",
                  colorSource: "text-color",
                },
                color: "neutral9",
                onClick: () => {},
                variant: "faded",
                isIconOnly: true,
              },
              {
                icon: {
                  name: "material-symbols:format-list-bulleted-rounded",
                  library: "iconify",
                  color: "blue4",
                  colorSource: "text-color",
                },
                color: "neutral9",
                onClick: () => setModeList("table"),
                key: "table",
                variant: modeList === "table" ? "bordered" : "faded",
                isIconOnly: true,
              },
              {
                icon: {
                  name: "material-symbols:grid-view-outline-rounded",
                  library: "iconify",
                  color: "blue4",
                  colorSource: "text-color",
                },
                color: "neutral9",
                onClick: () => setModeList("cards"),
                key: "cards",
                variant: modeList === "cards" ? "bordered" : "faded",
                isIconOnly: true,
              },
            ]}
          />
          <div className="justify-start w-full">
            <TabsFilter
              elements={simpleTabs1}
              variant="bordered"
              onChangeTabs={() => {}}
              radius="md"
              className="bg-Black"
            />
          </div>
          <Card className="p-3 w-full min-h-[455px]">
            <CardHeader className="flex flex-col justify-center items-center gap-4 px-0 w-full h-full">
              <div className="justify-start w-full">
                <TabsFilter
                  elements={simpleTabs}
                  onChangeTabs={handleFilterChange}
                />
              </div>
              <MlTable
                columns={[
                  {
                    key: "operation",
                    label: "Operación",
                  },
                  {
                    key: "property",
                    label: "Propietario",
                    render: (item) => (
                      <div className="flex flex-col gap-2">
                        <span>{item.property.name}</span>
                        <Link
                          to={`/dashboard/properties/${item.property.id}`}
                          className="text-light-blue4 hover:text-Sova text-sm hover:underline"
                        >
                          {item.property.address}
                        </Link>
                      </div>
                    ),
                  },
                  {
                    label: "Inmueble",
                    key: "inmueble",
                    render: (item) => (
                      <div className="flex flex-col gap-2">
                        <span>{item.inmueble.title}</span>
                        <span>{item.inmueble.direction}</span>
                      </div>
                    ),
                  },
                  {
                    label: "Renta",
                    key: "renta",
                  },
                  {
                    label: "Creación",
                    key: "creation",
                  },
                  {
                    label: "Estado",
                    key: "status",
                    render: (item: { status: StatusProperty }) => {
                      const config = statusConfig[item.status];

                      return (
                        <Chip
                          variant="solid"
                          className={`${config.tailwindClass} shadow-none border-none rounded-[4px] px-1 py-1 text-xs font-medium text-white`}
                        >
                          {config.label}
                        </Chip>
                      );
                    },
                  },
                ]}
                data={filteredOperations}
                pageSize={0}
                totalItems={0}
                emptyContent={
                  <div className="flex flex-col justify-center items-center gap-4 h-80">
                    <AtTypographic level="p" color="neutral4">
                      Aún no tienes operaciones.
                    </AtTypographic>
                    <Link
                      to={`/dashboard/properties`}
                      className="font-semibold text-light-blue4 hover:text-Sova text-xs hover:underline"
                    >
                      ¿Quieres crear la primera?
                    </Link>
                  </div>
                }
                className="min-h-80"
              />
            </CardHeader>
          </Card>
        </CardIconLabel>
      </div>
    </div>
  );
};

export default StatisticsCardsAdmin;
