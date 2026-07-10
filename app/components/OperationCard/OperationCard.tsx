import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from "@heroui/dropdown";
import { Card, CardBody } from "@heroui/card";

import { Link } from "@remix-run/react";
import { TransactionStatus } from "~/api/transactions/types";
import { OperationCardProps } from "./types";
import { AtAvatar, AtChip, AtTypographic } from "~/lib/atomic";
import { AtIcon } from "~/lib/atomic/atoms";

const OperationCard = ({
  operation,
  statusConfig,
  propertyEnum,
  onDropdownAction,
  onDropdownActionEdit,
  onCollaboratorsChange,
}: OperationCardProps) => {
  const config = statusConfig[operation?.status];
  const maxAvatars = 3;
  const collaborators = operation?.collaborators ?? [];
  const visible = collaborators.slice(0, maxAvatars);
  const rest = collaborators.length - maxAvatars;

  const handleDropdownAction = (key: React.Key) => {
    const keyString = String(key);
    if (
      keyString === "add-colaborators" ||
      keyString === "change-colaborators" ||
      keyString === "delete-colaborators"
    ) {
      onCollaboratorsChange?.(operation?.collaborators);
    }
    onDropdownAction(
      keyString,
      operation?.id,
      operation?.collaborators,
      operation.status,
    );
  };

  const handleDropdownActionEdit = (key: React.Key) => {
    const keyString = String(key);
    onDropdownActionEdit(keyString, operation?.id);
  };

  return (
    <Card className="shadow-none border border-light-blue7 w-full max-w-[400px]">
      <CardBody className="p-4">
        {/* Header Section */}
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-2">
            {/* Avatars Section */}
            <div className="flex flex-col mt-2 w-11">
              <div className="flex flex-col items-center -space-y-2">
                {visible.map((el) => (
                  <AtAvatar key={el._id} name={el.name} size="sm" isBordered />
                ))}
                {rest > 0 && (
                  <AtAvatar name={`+${rest}`} size="sm" isBordered />
                )}
              </div>
            </div>

            {/* Owner Info */}
            <div>
              <AtTypographic level="h3" color="neutral2">
                Propietario
              </AtTypographic>
              <AtTypographic level="p" color="neutral4">
                {operation?.owner?.owner
                  ? `${operation?.owner?.owner?.name ?? ""} ${
                      operation?.owner?.owner?.surename ?? ""
                    }`.trim() || "--"
                  : "--"}
              </AtTypographic>
              {operation.status === TransactionStatus.DRAFT ? (
                <AtTypographic level="p" className="italic" color="neutral2">
                  {operation?.internalId}
                </AtTypographic>
              ) : (
                <Link
                  to={`/transactions/${operation?.id}`}
                  className="text-light-blue4 text-xs hover:underline italic"
                >
                  {operation?.internalId}
                </Link>
              )}
            </div>
          </div>

          {/* Status and Actions */}
          <div className="flex items-center gap-2">
            <AtChip
              variant="solid"
              className={`${config.tailwindClass} text-light-neutral9 shadow-none border-none rounded-[4px] px-1 py-1 text-xs font-semibold`}
            >
              {config.label}
            </AtChip>

            {operation.status === TransactionStatus.DRAFT ? (
              <Dropdown>
                <DropdownTrigger className="cursor-pointer">
                  <AtIcon
                    library="iconify"
                    color="neutral1"
                    colorSource="text-color"
                    name="material-symbols:more-vert"
                    className="w-7 h-7"
                  />
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Profile Actions"
                  variant="flat"
                  onAction={handleDropdownActionEdit}
                >
                  <DropdownSection>
                    <DropdownItem key="edit-operation">
                      Editar operación
                    </DropdownItem>
                    <DropdownItem key="delete-operation">
                      Eliminar operación
                    </DropdownItem>
                  </DropdownSection>
                </DropdownMenu>
              </Dropdown>
            ) : (
              <Dropdown>
                <DropdownTrigger className="cursor-pointer">
                  <AtIcon
                    library="iconify"
                    color="neutral1"
                    name="material-symbols:more-vert"
                    className="w-7 h-7"
                  />
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Profile Actions"
                  variant="flat"
                  onAction={handleDropdownAction}
                >
                  <DropdownSection showDivider>
                    <DropdownItem key="open-operation">
                      Abrir operación
                    </DropdownItem>
                  </DropdownSection>
                  <DropdownSection showDivider>
                    <DropdownItem
                      key={
                        operation.status === TransactionStatus.ARCHIVED
                          ? "unarchive-operation"
                          : "archive-operation"
                      }
                    >
                      {operation.status === TransactionStatus.ARCHIVED
                        ? "Desarchivar operación"
                        : "Archivar operación"}
                    </DropdownItem>
                    <DropdownItem key="delete-operation">
                      Eliminar operación
                    </DropdownItem>
                  </DropdownSection>
                  <DropdownSection>
                    <DropdownItem key="add-colaborators">
                      Asignar colaborador
                    </DropdownItem>
                    <DropdownItem key="change-colaborators">
                      Cambiar colaborador
                    </DropdownItem>
                    <DropdownItem key="delete-colaborators">
                      Eliminar colaborador
                    </DropdownItem>
                  </DropdownSection>
                </DropdownMenu>
              </Dropdown>
            )}
          </div>
        </div>

        {/* Property and Rent Info */}
        <div className="gap-6 grid grid-cols-2 mt-6 ml-12">
          <div className="flex flex-col gap-2">
            <AtTypographic level="h3" color="neutral2">
              Propiedad
            </AtTypographic>
            <AtTypographic level="span" color="neutral4">
              {operation?.rentalProperty
                ? `${propertyEnum[operation?.rentalProperty?.type]} - ${
                    operation?.rentalProperty?.street ?? "--"
                  }, ${operation?.rentalProperty?.city ?? "--"} ${
                    operation?.rentalProperty?.state ?? ""
                  }`
                : "--"}
            </AtTypographic>
          </div>
          <div className="flex flex-col gap-2">
            <AtTypographic level="h3" color="neutral2">Renta</AtTypographic>
            <AtTypographic level="span" color="neutral4">
              {operation?.leaseDetails?.amount
                ? `${operation?.leaseDetails?.amount} $`
                : "--"}
            </AtTypographic>
          </div>
        </div>

        {/* Dates Info */}
        <div className="gap-6 grid grid-cols-2 mt-6 ml-12">
          <div>
            <AtTypographic level="h3" className="text-gray-700">Creación</AtTypographic>
            <AtTypographic level="span" color="neutral2">
              {operation?.leaseDetails?.startDate?.split("T")[0] || "--"}
            </AtTypographic>
          </div>
          <div>
            <AtTypographic level="h3" className="text-gray-700">Finalización</AtTypographic>
            <AtTypographic level="span" color="neutral2">
              {operation?.leaseDetails?.endDate?.split("T")[0] || "--"}
            </AtTypographic>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};

export default OperationCard;
