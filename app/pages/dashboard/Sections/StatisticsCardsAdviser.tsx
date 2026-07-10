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
  typeMap,
} from "../utils";
import { AtTypographic, MlTable } from "~/lib/atomic";
import { Link, useNavigate } from "@remix-run/react";
import { MlSearchBar } from "~/lib/atomic/molecules";
import TabsFilter from "~/components/TabsFilter";
import { useState } from "react";
import { Chip } from "@heroui/chip";
import useOperationsPage from "~/pages/operations/useOperationsPage";
import { Avatar, AvatarGroup } from "@heroui/avatar";
import { useLoginStore } from "~/store/loginStore";
import { TransactionStatus, Transaction } from "~/api/transactions/types";
import { Skeleton } from "@heroui/skeleton";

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

interface StatisticsCardsAdviserProps {}

const StatisticsCardsAdviser = ({}: StatisticsCardsAdviserProps) => {
  const { getManyTransactionsData, setStatus, loading } = useOperationsPage();
  const navigate = useNavigate();

  const [modeList, setModeList] = useState<"cards" | "table">("table");

  const handleSecondaryFilterChange = (filter: string) => {
    setStatus(filter as TransactionStatus);
  };

  const handleRowClick = (item: Transaction) => {
    if (item.status === TransactionStatus.DRAFT || !item?.id) return;
    navigate(`/transactions/${item.id}`);
  };

  return (
    <div className="scrollbar-hidden flex xl:flex-row flex-col flex-wrap w-full overflow-auto">
      <div className="flex flex-col items-start bg-light-neutral8 w-full">
        <CardIconLabel
          icon="material-symbols:assignment-outline-rounded"
          label="Operaciones recientes"
          href="/transactions"
        >
          {!loading ? (
            <Card className="flex items-start p-3 w-full min-h-[455px]">
              <CardHeader className="flex flex-col items-start gap-4 px-0 w-full">
                <MlSearchBar
                  buttons={[
                    {
                      children: "Filtros",
                      color: "blue6",
                      variant: "ghost",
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
                      color: "blue6",
                      variant: "ghost",
                      onClick: () => {},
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
                    elements={simpleTabs}
                    onChangeTabs={handleSecondaryFilterChange}
                  />
                </div>
                <MlTable
                  columns={[
                    {
                      key: "collaborators",
                      label: "Colaboradores",
                      render: (item: Transaction) => (
                        <AvatarGroup
                          className="flex flex-row"
                          isBordered
                          max={3}
                        >
                          {item?.collaborators?.map((el) => (
                            <Avatar
                              color="default"
                              key={el._id}
                              name={el.name}
                              className={""}
                            />
                          )) || (
                            <Avatar color="default" name="--" className="" />
                          )}
                        </AvatarGroup>
                      ),
                    },
                    {
                      key: "owner",
                      label: "Propietario",
                      render: (item: Transaction) => (
                        <div className="flex flex-col gap-2">
                          <AtTypographic level="span" color="neutral2">
                            {item?.owner?.id || "--"}
                          </AtTypographic>
                          {item.status === TransactionStatus.DRAFT ? (
                            <AtTypographic level="p" color="neutral2" className="italic">
                              {item?.internalId}
                            </AtTypographic>
                          ) : (
                            <Link
                              to={`/transactions/${item?.id}`}
                              className="text-light-blue4 text-xs hover:underline italic"
                            >
                              {item?.internalId}
                            </Link>
                          )}
                        </div>
                      ),
                    },
                    {
                      label: "Operación",
                      key: "type",
                      render: (item: Transaction) => (
                        <div className="flex flex-col gap-2">
                          <span>{typeMap[item.type]}</span>
                        </div>
                      ),
                    },
                    {
                      label: "Estado",
                      key: "status",
                      render: (item: Transaction) => {
                        const config = statusConfig[item.status] || {
                          label: "Desconocido",
                          tailwindClass: "bg-light-neutral4",
                        };

                        return (
                          <Chip
                            variant="solid"
                            className={`${config.tailwindClass} text-light-neutral9 shadow-none border-none rounded-[4px] px-1 py-1 text-xs font-semibold`}
                          >
                            {config.label}
                          </Chip>
                        );
                      },
                    },
                  ]}
                  data={getManyTransactionsData || []}
                  onRowClick={handleRowClick}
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
          ) : (
            <Skeleton className="rounded-lg w-full h-[455px]" />
          )}
        </CardIconLabel>
      </div>
    </div>
  );
};

export default StatisticsCardsAdviser;
