import { useEffect, useMemo, useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import SelectableCardRadio from "~/components/SelectedCardRadio";
import { ClientRole } from "~/api/client/types";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Divider } from "@heroui/divider";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { RadioGroup } from "@heroui/radio";

interface NewClientModalProps {
  roles: Array<string>;
  onConfirm?: (selectedRole: string | null, roles: Array<ClientRole>) => void;
}

export const NewClientModal = ({ roles, onConfirm }: NewClientModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCard0, setSelectedCard0] = useState<ClientRole | null>(null);
  const [selectedCard1, setSelectedCard1] = useState<ClientRole | null>(null);
  const [selectedCard2, setSelectedCard2] = useState<ClientRole | null>(null);
  const [selectedCard3, setSelectedCard3] = useState<ClientRole | null>(null);
  const [numberRoles, setNumberRoles] = useState<number>(1);

  const selectedCard = useMemo(() => {
    const all = [
      selectedCard0,
      selectedCard1,
      selectedCard2,
      selectedCard3,
    ].filter(Boolean);

    const unique = Array.from(new Set(all));

    return unique;
  }, [selectedCard0, selectedCard1, selectedCard2, selectedCard3]);

  useEffect(() => {
    setNumberRoles(roles?.length - 1);
  }, [roles]);

  useEffect(() => {
    if (!roles) return;
    const newCards: (ClientRole | null)[] = [
      selectedCard0,
      selectedCard1,
      selectedCard2,
      selectedCard3,
    ];

    roles.forEach((role, index) => {
      if (role && newCards[index] !== (role as ClientRole)) {
        newCards[index] = role as ClientRole;
      }
    });

    setSelectedCard0(newCards[1] || null);
    setSelectedCard1(newCards[2] || null);
    setSelectedCard2(newCards[3] || null);
    setSelectedCard3(newCards[4] || null);
  }, [roles]);

  const rolesList = [
    { id: ClientRole.OWNER, title: "Propietario" },
    { id: ClientRole.TENANT, title: "Inquilino" },
    { id: ClientRole.LANDLORD, title: "Fiador" },
    { id: ClientRole.JOINT_OBLIGOR, title: "Obligado solidario" },
  ];

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setSelectedCard0(null);
      setSelectedCard1(null);
      setSelectedCard2(null);
      setSelectedCard3(null);
    }
  };

  const handleAddRole = () => {
    setNumberRoles(numberRoles + 1);
  };

  const handleConfirm = (onClose: () => void) => {
    if (onConfirm)
      onConfirm(
        selectedCard[0],
        selectedCard.filter((role) => role !== null)
      );
    onClose();
  };

  const steps = [
    { key: "step1", label: "Cliente", stepIndex: 0 },
    { key: "step2", label: "Cambiar o agregar rol", stepIndex: 1 },
  ];

  return (
    <>
      {roles.length < 5 && (
        <Button
          variant="solid"
          color="primary"
          className="bg-transparent"
          onPress={() => setIsOpen(true)}
        >
          <div className="font-semibold text-light-blue4 hover:text-Sova text-xs hover:underline cursor-pointer">
            Cambiar o agregar rol
          </div>
        </Button>
      )}

      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="center"
        className="min-w-[720px]"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <Breadcrumbs
                  separator={
                    <Icon
                      icon="lucide:chevron-right"
                      className="text-gray-400"
                    />
                  }
                  itemClasses={{
                    item: ["text-gray-500", "hover:text-gray-700"],
                    separator: "px-2",
                    base: ["font-medium"],
                  }}
                  className="cursor-pointer"
                >
                  {steps.map(({ key, label, stepIndex }) => (
                    <BreadcrumbItem
                      key={key}
                      isCurrent={stepIndex === 1}
                      onClick={() => {}}
                    >
                      <AtTypographic
                        level="p"
                        {...(stepIndex === 1 ? { color: "blue1" } : {})}
                      >
                        {label}
                      </AtTypographic>
                    </BreadcrumbItem>
                  ))}
                </Breadcrumbs>

                <Divider className="my-2" />
              </ModalHeader>

              <ModalBody className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[633px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
                <div className="flex flex-col gap-1">
                  <AtTypographic level="span" color="neutral1">
                    Rol actual
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral4">
                    Cambia el rol actual del cliente
                  </AtTypographic>
                  <div className="w-full">
                    <RadioGroup
                      value={selectedCard0}
                      onValueChange={(val) =>
                        setSelectedCard0(val as ClientRole)
                      }
                    >
                      <div className="gap-4 grid grid-cols-2">
                        {rolesList.map((role) => (
                          <SelectableCardRadio
                            key={role.id}
                            id={role.id}
                            title={role.title}
                            isSelected={selectedCard0 === role.id}
                            onSelect={(id) =>
                              setSelectedCard0(id as ClientRole)
                            }
                          />
                        ))}
                      </div>
                    </RadioGroup>

                    <Divider className="bg-light-blue7 my-2 text-light-blue7" />
                  </div>

                  {numberRoles > 0 && (
                    <div className="flex flex-col gap-1 mt-2 w-full">
                      <AtTypographic level="span" color="neutral1">
                        Nuevo rol
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral4">
                        Agrega un nuevo rol de ser requerido
                      </AtTypographic>
                      <div className="w-full">
                        <RadioGroup
                          value={selectedCard1}
                          onValueChange={(val) =>
                            setSelectedCard1(val as ClientRole)
                          }
                        >
                          <div className="gap-4 grid grid-cols-2">
                            {rolesList.map((role) => (
                              <SelectableCardRadio
                                key={`${role.id}-1`}
                                id={role.id}
                                title={role.title}
                                isSelected={selectedCard1 === role.id}
                                onSelect={(id) =>
                                  setSelectedCard1(id as ClientRole)
                                }
                              />
                            ))}
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}
                  {numberRoles > 1 && (
                    <div className="flex flex-col gap-1 mt-2 w-full">
                      <AtTypographic level="span" color="neutral1">
                        Nuevo rol
                      </AtTypographic>

                      <div className="w-full">
                        <RadioGroup
                          value={selectedCard2}
                          onValueChange={(val) =>
                            setSelectedCard2(val as ClientRole)
                          }
                        >
                          <div className="gap-4 grid grid-cols-2">
                            {rolesList.map((role) => (
                              <SelectableCardRadio
                                key={`${role.id}-2`}
                                id={role.id}
                                title={role.title}
                                isSelected={selectedCard2 === role.id}
                                onSelect={(id) =>
                                  setSelectedCard2(id as ClientRole)
                                }
                              />
                            ))}
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}
                  {numberRoles > 2 && (
                    <div className="flex flex-col gap-1 w-full">
                      <AtTypographic level="span" color="neutral1">
                        Nuevo rol
                      </AtTypographic>

                      <div className="w-full">
                        <RadioGroup
                          value={selectedCard3}
                          onValueChange={(val) =>
                            setSelectedCard3(val as ClientRole)
                          }
                        >
                          <div className="gap-4 grid grid-cols-2 py-4">
                            {rolesList.map((role) => (
                              <SelectableCardRadio
                                key={`${role.id}-3`}
                                id={role.id}
                                title={role.title}
                                isSelected={selectedCard3 === role.id}
                                onSelect={(id) =>
                                  setSelectedCard3(id as ClientRole)
                                }
                              />
                            ))}
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  )}
                  {numberRoles < 3 && (
                    <Button
                      variant="flat"
                      onPress={handleAddRole}
                      className="mt-2"
                    >
                      Agregar otro
                    </Button>
                  )}
                </div>
              </ModalBody>

              <ModalFooter>
                <AtButton
                  variant="ghost"
                  color="blue4"
                  onPress={onClose}
                  className="w-fit text-light-blue1"
                >
                  Regresar
                </AtButton>
                <AtButton
                  variant="solid"
                  color="blue1"
                  onPress={() => handleConfirm(onClose)}
                  isDisabled={!selectedCard}
                  className="bg-light-blue4 w-fit text-light-neutral9"
                >
                  Continuar
                </AtButton>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};
