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
  operationsRecent,
  StatusProperty,
  statusConfig,
  typeMap,
} from "../utils";
import { AtTypographic, MlTable } from "~/lib/atomic";
import { Link, useNavigate } from "@remix-run/react";
import { User } from "~/store/loginStore";
import { Chip } from "@heroui/chip";
import useColaboratorPage from "~/pages/colaborators/useColaboratorsPage";
import { Skeleton } from "@heroui/skeleton";
import useOperationsPage from "~/pages/operations/useOperationsPage";
import { Avatar, AvatarGroup } from "@heroui/avatar";
import { TransactionStatus, Transaction } from "~/api/transactions/types";
import { Collaborator } from "~/api/collaborators/types";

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

interface StatisticsCardsManagerProps {}

const StatisticsCardsManager = ({}: StatisticsCardsManagerProps) => {
  const { collaborators, loading } = useColaboratorPage();
  const { getManyTransactionsData, loading: loadingTransaction } =
    useOperationsPage();
  const navigate = useNavigate();

  const handleRowClick = (item: Transaction) => {
    if (item.status === TransactionStatus.DRAFT || !item?.id) return;
    navigate(`/transactions/${item.id}`);
  };

  const dataTableCollator = [
    {
      key: "name" as keyof Collaborator,
      label: "Nombre",
      render: (item: Collaborator) => (
        <AtTypographic level="p" color="neutral1" className="flex items-center gap-2">
          {item.name} {item.surename}
        </AtTypographic>
      ),
    },
    {
      key: "email" as keyof Collaborator,
      label: "Correo",
    },
    {
      key: "clients" as keyof Collaborator,
      label: "Operaciones activas",
      render: (item: Collaborator) => (
        <AtTypographic level="p" color="neutral1" className="flex items-center gap-2">
          {item?.clients?.length || "--"}
        </AtTypographic>
      ),
    },
    {
      key: "status" as keyof Collaborator,
      label: "Conexión",
      render: (item: Collaborator) => {
        if (item.status === "ACTIVE") {
          return (
            <div className="flex items-center gap-2 h-12">
              <div className="bg-light-green1 rounded-full w-1 h-1"></div>
              <AtTypographic level="p" color="green1">Conectado</AtTypographic>
            </div>
          );
        }
        if (item.status === "INACTIVE") {
          return (
            <div className="flex items-center gap-2 h-12">
              <div className="bg-light-fbRed1 rounded-full w-1 h-1"></div>
              <p className="text-light-fbRed1">Desconectado</p>
            </div>
          );
        }
      },
    },
  ];

  return (
    <div className="scrollbar-hidden flex xl:flex-row flex-col flex-wrap w-full overflow-auto">
      <div className="flex flex-col w-full xl:w-1/2">
        <CardIconLabel
          icon="material-symbols:assignment-outline-rounded"
          label="Colaboradores"
          href="/colaborators"
        >
          {!loading ? (
            <Card className="p-3 w-full min-h-[455px]">
              <CardHeader className="flex flex-col justify-start items-center gap-4 px-0 w-full h-full">
                <MlTable
                  columns={dataTableCollator}
                  data={collaborators}
                  pageSize={0}
                  totalItems={0}
                />
                {/* 
              {user?.authorization ? (
              ) : (
                <div className="flex flex-col justify-center items-center w-[268px] h-full">
                  <AtTypographic
                    level="p"
                    className="font-normal text-light-neutral4 text-sm text-center"
                  >
                    Se requiere autorización de la inmobiliaria para acceder a
                  </AtTypographic>
                  <AtTypographic
                    level="p"
                    className="font-semibold text-light-neutral2 text-sm"
                  >
                    Colaboradores
                  </AtTypographic>
                </div>
              )} */}
              </CardHeader>
            </Card>
          ) : (
            <Skeleton className="rounded-lg w-full h-[455px]" />
          )}
        </CardIconLabel>
      </div>
      <div className="flex flex-col w-full xl:w-1/2">
        <CardIconLabel
          icon="material-symbols:assignment-outline-rounded"
          label="Operaciones recientes"
          href="/transactions"
        >
          {!loadingTransaction ? (
            <Card className="p-3 w-full min-h-[455px]">
              <CardHeader className="flex flex-col justify-start items-start gap-4 px-0 w-full h-full">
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
                />
                {/* 
              {user?.authorization ? (
              ) : (
                <div className="flex flex-col justify-center items-center w-[268px] h-full">
                  <AtTypographic
                    level="p"
                    className="font-normal text-light-neutral4 text-sm text-center"
                  >
                    Se requiere autorización de la inmobiliaria para acceder a
                  </AtTypographic>
                  <AtTypographic
                    level="p"
                    className="font-semibold text-light-neutral2 text-sm"
                  >
                    Operaciones
                  </AtTypographic>
                </div>
              )} */}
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

export default StatisticsCardsManager;
