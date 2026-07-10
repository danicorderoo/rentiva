import { RadioGroup } from "@heroui/radio";
import { useParams } from "@remix-run/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ModalCustom } from "~/components";
import { AtLoader, AtTypographic } from "~/lib/atomic";
import SelectableCardRadio from "~/components/SelectedCardRadio";
import { useClient, useLegalEntity } from "~/hooks";
import { useBreadcrumbNavigation } from "~/hooks/useBreadcrumbNavigation";
import { AtButton } from "~/lib/atomic";
import { TmDashboard } from "~/lib/atomic/templates";
import { PropertyTypeEnum } from "~/pages/clients/@types";
import CreateProperty from "~/pages/clients/Sections/CreateProperty";
import useClientsPage from "~/pages/clients/useClientsPage";
import { NewClient } from "~/pages/singles/Sections";
import { useDashboardStore } from "~/store/dashboardStore";

const SingleClients = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [typeCreate, setTypeCreate] = useState<PropertyTypeEnum>(
    PropertyTypeEnum.RENT,
  );
  const { id, type } = useParams();
  const { getFisicClientById } = useClient();
  const { getLegalEntity } = useLegalEntity();
  const { selectedCard, setIsCreate, handleRefetch, isCreate } =
    useClientsPage();
  const { setBreadcrumbs } = useDashboardStore();
  const { navigateBackToClients } = useBreadcrumbNavigation();

  // Obtener datos del cliente según el tipo
  const {
    data: fisicClient,
    loading: loadingFisicClient,
    error: errorFisicClient,
    refetch: refetchFisicClient,
  } = getFisicClientById;
  const {
    data: legalClient,
    loading: loadingLegalClient,
    error: errorLegalClient,
    refetch: refetchLegalClient,
  } = getLegalEntity;

  enum PersonFilterEnum {
    FISIC = "persona-fisica",
    LEGAL = "persona-moral",
  }

  const handleRefresh = useCallback(() => {
    if (!id) {
      return;
    }

    if (type === PersonFilterEnum.FISIC) {
      refetchFisicClient({ getClientByIdId: id });
      return;
    }

    if (type === PersonFilterEnum.LEGAL) {
      refetchLegalClient({ getLegalEntityId: id });
    }
  }, [id, type, refetchFisicClient, refetchLegalClient]);

  useEffect(() => {
    handleRefresh();
  }, [handleRefresh, id, type]);

  // Determinar el cliente actual basado en el tipo
  const currentClient = useMemo(() => {
    if (type === PersonFilterEnum.FISIC) {
      return fisicClient?.getClientById;
    }
    if (type === PersonFilterEnum.LEGAL) {
      return legalClient?.getLegalEntity;
    }

    return null;
  }, [type, fisicClient, legalClient, loadingFisicClient, loadingLegalClient]);

  // Determinar si está cargando
  const isLoading = useMemo(() => {
    const loading =
      (type === PersonFilterEnum.FISIC && loadingFisicClient) ||
      (type === PersonFilterEnum.LEGAL && loadingLegalClient);

    return loading;
  }, [type, loadingFisicClient, loadingLegalClient]);

  // Función para manejar la navegación de regreso y reiniciar breadcrumbs
  const handleBackNavigation = () => {
    navigateBackToClients();
  };

  // Tags para NewClient
  const clientTags = useMemo(() => {
    const tags = [
      type === PersonFilterEnum.FISIC
        ? PersonFilterEnum.FISIC
        : PersonFilterEnum.LEGAL,
    ];

    if (
      selectedCard &&
      Object.values(PersonFilterEnum).includes(selectedCard as PersonFilterEnum)
    ) {
      tags.push(selectedCard as PersonFilterEnum);
    }
    return tags;
  }, [type, selectedCard]);

  if (!id) {
    return (
      <div className="flex justify-center items-center w-full h-full">
        <AtTypographic level="p">ID de cliente no proporcionado</AtTypographic>
      </div>
    );
  }

  const rolesList = [
    { id: PropertyTypeEnum.RENT, title: "En renta" },
    { id: PropertyTypeEnum.GUARANTEE, title: "En garantía" },
  ];

  const onClose = () => {
    setIsOpen(false);
  };

  const modalSelectPropertie: {
    id: string;
    header?: React.ReactNode;
    body?: React.ReactNode;
    footer?: React.ReactNode;
  }[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="blue1">
              Nueva propiedad
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="p" color="neutral1">Nueva propiedad</AtTypographic>
            <AtTypographic level="p" color="neutral4">
              Elige el tipo de propiedad
            </AtTypographic>
            <RadioGroup
              classNames={{
                wrapper:
                  "flex-row flex-nowrap justify-between items-center py-4 w-full",
              }}
              orientation="horizontal"
              value={typeCreate}
              onValueChange={(value) =>
                setTypeCreate(value as PropertyTypeEnum)
              }
            >
              {rolesList.map((role) => (
                <SelectableCardRadio
                  onSelect={() => {
                    setTypeCreate(role.id);
                  }}
                  key={role.id}
                  id={role.id}
                  title={role.title}
                  isSelected={typeCreate === role.id}
                />
              ))}
            </RadioGroup>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onClose}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={() => {
                setIsOpen(false);
                setIsCreate(true);
              }}
              className="bg-light-blue4 text-light-neutral9"
            >
              Continuar
            </AtButton>
          </>
        ),
      },
    ],
    [typeCreate],
  );

  return (
    <div className="relative flex w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        {isLoading ? (
          <div className="flex justify-center items-center w-full h-full">
            <AtLoader variant="plus-icon" size="3xl" color="blue4" />
          </div>
        ) : (
          <div className="flex flex-col gap-4 p-6">
            {!isCreate && (
              <NewClient
                handleRefresh={handleRefresh}
                tags={[...clientTags, ...(currentClient?.role || [])]}
                onBack={handleBackNavigation}
                setIsCreate={setIsCreate}
                refetch={handleRefetch}
                client={currentClient || undefined}
                setIsOpen={setIsOpen}
                setTypeCreate={setTypeCreate}
                id={id}
              />
            )}
            {isCreate && (
              <CreateProperty
                owner={id}
                onBack={() => {
                  setIsCreate(false);
                  // Restaurar las migas de pan del cliente cuando regresa de crear propiedad
                  const clientName = currentClient?.name || "Cliente";
                  const clientTypeLabel =
                    type === PersonFilterEnum.FISIC
                      ? "Persona física"
                      : "Persona moral";
                  setBreadcrumbs([
                    { label: "Clientes", href: "/clients" },
                    { label: clientTypeLabel, href: "" },
                    { label: clientName, href: "", isCurrent: true },
                  ]);
                }}
                typeCreate={typeCreate}
              />
            )}
          </div>
        )}
        <ModalCustom
          isOpen={isOpen}
          onClose={onClose}
          fullSteps={modalSelectPropertie}
          heightClass="max-h-[288px]"
          widthClass="max-w-[700px]"
        />
      </TmDashboard>
    </div>
  );
};

export default SingleClients;
