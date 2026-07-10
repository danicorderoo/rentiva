import { Card, CardHeader } from "@heroui/card";
import { Link, useNavigate } from "@remix-run/react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";
import {
  CardColors,
  CardIconLabel,
  CommissionCarousel,
  FilterTable,
} from "~/components";
import { CardColorsProps } from "~/components/CardColors";
import { AtTypographic, MlTable } from "~/lib/atomic";
import {
  cardsTutorial,
  chartOptionsBar,
  chartOptionsPie,
  dropdownMenu,
  operationsRecent,
  statusConfig,
  StatusProperty,
  typeMap,
} from "../utils";
import { Chip } from "@heroui/chip";
import { Avatar, AvatarGroup } from "@heroui/avatar";
import { useLoginStore } from "~/store/loginStore";
import useOperationsPage from "~/pages/operations/useOperationsPage";
import { useDashboardPage } from "../useDashboardPage";
import { Skeleton } from "@heroui/skeleton";
import { TransactionStatus, Transaction } from "~/api/transactions/types";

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

const StatisticsCardsOwner = () => {
  const { commissionCarouselMensual, chartDataBar, chartDataPie, allLoading } =
    useDashboardPage();
  const { getManyTransactionsData } = useOperationsPage();
  const navigate = useNavigate();

  const handleRowClick = (item: Transaction) => {
    if (item.status === TransactionStatus.DRAFT || !item?.id) return;
    navigate(`/transactions/${item.id}`);
  };

  return (
    <div className="scrollbar-hidden flex xl:flex-row flex-col flex-wrap w-full overflow-auto">
      <div className="flex flex-col w-full xl:w-1/2">
        <CardIconLabel
          topBorde
          icon="material-symbols:paid-outline-rounded"
          label="Comisiones"
          href="/finance"
        >
          {!allLoading ? (
            <Card className="px-0 border-none w-full h-[147px]">
              <CardHeader className="flex flex-col justify-between items-center gap-4 px-0 w-full">
                <div className="px-5 w-full">
                  <FilterTable
                    title="Comisiones generadas"
                    dropdown={dropdownMenu}
                  />
                </div>
                <CommissionCarousel>
                  {commissionCarouselMensual?.map(
                    (item: CardColorsProps, index: number) => {
                      const colorText =
                        index % 2 === 0
                          ? "text-light-blue4"
                          : "text-light-purple1";
                      const colorBackground =
                        index % 2 === 0 ? "bg-light-blue8" : "bg-light-purple4";

                      return (
                        <CardColors
                          key={index}
                          name={item.name}
                          value={item.value}
                          color={{
                            background: colorBackground,
                            text: colorText,
                          }}
                        />
                      );
                    },
                  )}
                </CommissionCarousel>
              </CardHeader>
            </Card>
          ) : (
            <Skeleton className="rounded-lg w-full h-[147px]" />
          )}
          <div className="flex gap-5">
            {!allLoading ? (
              <Card className="flex flex-col justify-center items-center bg-light-neutral9 p-0 border-none rounded-lg w-full h-[147px]">
                <CardHeader className="flex flex-col justify-center items-center gap-4 px-4 w-full">
                  {chartDataBar.labels.length > 0 ? (
                    <Bar
                      // @ts-ignore - Chart.js typing issue with callback parameters
                      options={chartOptionsBar}
                      data={chartDataBar}
                      height={145}
                      className="max-w-full"
                    />
                  ) : (
                    <div className="flex justify-center items-center w-full h-full">
                      <AtTypographic
                        level="p"
                        color="neutral1"
                        className="text-center"
                      >
                        Sin datos
                      </AtTypographic>
                    </div>
                  )}
                </CardHeader>
              </Card>
            ) : (
              <Skeleton className="rounded-lg w-full h-[147px]" />
            )}
            <Card className="flex flex-col justify-center items-center bg-light-neutral9 p-0 border-none rounded-lg w-full h-[147px]">
              {!allLoading ? (
                <CardHeader className="flex flex-col justify-center items-center gap-4 px-4 w-full">
                  {chartDataBar.labels.length > 0 ? (
                    <Pie
                      options={chartOptionsPie}
                      data={chartDataPie}
                      height={125}
                      className="max-w-full"
                    />
                  ) : (
                    <div className="flex justify-center items-center w-full h-full">
                      <AtTypographic
                        level="p"
                        color="neutral1"
                        className="text-center"
                      >
                        Sin datos
                      </AtTypographic>
                    </div>
                  )}
                </CardHeader>
              ) : (
                <Skeleton className="rounded-lg w-full h-[147px]" />
              )}
            </Card>
          </div>
        </CardIconLabel>
        <CardIconLabel
          topBorde
          icon="material-symbols:help-outline-rounded"
          label="Tutoriales y recursos"
          href="/help"
        >
          <CommissionCarousel>
            {cardsTutorial?.map((item: CardColorsProps, index: number) => {
              const colorText =
                index % 2 === 0 ? "text-[#1E6F72]" : "text-[#885FFF]";

              return (
                <CardColors
                  key={index}
                  name={item.name}
                  value={item.value}
                  color={{ text: colorText }}
                  loading={allLoading}
                />
              );
            })}
          </CommissionCarousel>
        </CardIconLabel>
      </div>
      <div className="flex flex-col w-full xl:w-1/2">
        <CardIconLabel
          icon="material-symbols:assignment-outline-rounded"
          label="Operaciones recientes"
          href="/transactions"
        >
          {!allLoading ? (
            <Card className="p-3 border-none w-full min-h-[455px]">
              <CardHeader className="flex flex-col justify-between items-center gap-4 px-0 w-full">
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
                            <AtTypographic
                              level="p"
                              color="neutral2"
                              className="italic"
                            >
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
                  className="border-none"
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

export default StatisticsCardsOwner;
