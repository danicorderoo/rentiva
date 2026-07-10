import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Client, SearchClient } from "~/api/client/types";
import { TypeUser } from "~/api/cotizacion/types";
import { LegalEntity } from "~/api/legalEntity/types";
import { TypeSearchClient } from "~/api/property/types";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import { OwnerEntityType } from "~/api/transactions/types";
import { OwnerEmailComboInput, Stepper } from "~/components";
import { useClientSearch, useOwner, useProperty, useToast } from "~/hooks";
import { useClientSearchUtils } from "~/pages/singles/clientSearchUtils";
import { AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { stepsControlValues } from "~/pages/operations/utils";
import { useTransactionStore } from "~/store/TransactionStore";
import {
  inputsCreatePropertyTransition,
  inputsIsCreate,
} from "~/utils/forms/formCreateProperty";
import {
  CustomModal,
  PropertyCreate,
  PropertyExistent,
  ShareModal,
  TransactionCreate,
} from "../..";
import { useStepValidation } from "../../hooks/useStepValidation";

interface StepBodyProps {
  onClose: () => void;
  onValidationTrigger?: () => void;
}

const StepBodyClient: React.FC<StepBodyProps> = ({ onValidationTrigger }) => {
  const { getOwnerProperties } = useProperty();
  const {
    data,
    propertyId,
    setIdProperty,
    stepControl,
    setStepControl,
    setData,
  } = useTransactionStore();

  const [openModalCompleteData, setOpenModalCompleteData] =
    useState<boolean>(false);
  const [isCreateValue, setIsCreateValue] = useState(false);
  const [openShere, setOpenShere] = useState<boolean>(false);
  const [selectedClient, setSelectedClient] = useState<
    Client | LegalEntity | null
  >(null);
  const [hasSelectedFromDropdown, setHasSelectedFromDropdown] = useState(false);
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [emailSearchStatus, setEmailSearchStatus] =
    useState<TypeSearchClient | null>(null);

  // Expone el estado de la búsqueda por correo para que handleCreateClient
  // (useOperationHandlers) bloquee "Continuar" con un mensaje visible cuando
  // el correo capturado pertenece a un usuario existente sin resolver.
  useEffect(() => {
    (window as any).getClientEmailSearchStatus = () => emailSearchStatus;
    return () => {
      delete (window as any).getClientEmailSearchStatus;
    };
  }, [emailSearchStatus]);

  const {
    canAdvanceFromStep0,
    validateStep0,
    canAdvanceFromStep2,
    validateStep2WithDetails,
  } = useStepValidation();
  const { showToast } = useToast();
  const { sendPublicForm } = useOwner();
  const [sendPublicFormMutation] = sendPublicForm;

  // Envía por correo el formulario público al propietario para que lo complete
  const handleRequestOwnerData = async (email: string) => {
    try {
      await sendPublicFormMutation({
        variables: {
          data: {
            email,
            typeOfProspect: TypeOfProspect.OWNER,
            personType: isCompany ? PersonType.MORAL : PersonType.FISICA,
          },
        },
      });
      showToast({
        type: "success",
        title: "Correo enviado",
        description: "Se envió el formulario al propietario correctamente.",
      });
    } catch (error) {
      showToast({
        type: "danger",
        title: "No se pudo enviar el correo",
        description: "Intenta nuevamente en unos momentos.",
      });
      // Re-lanzar para que el modal permanezca abierto y permita reintentar
      throw error;
    }
  };

  // Formulario principal para búsqueda de cliente
  const formSearchClient = useForm<any>({
    mode: "all",
    defaultValues: {
      query: "",
      ownerId: "",
      ownerName: "",
    },
  });

  // Determinar si es empresa según el tipo de owner
  const isCompany = data?.owner?.ownerType === OwnerEntityType.COMPANY;

  const { findClientByEmail } = useClientSearchUtils();

  const querySearchClient = formSearchClient.watch("query");

  // Hook de búsqueda para obtener los datos necesarios
  const {
    currentResult,
    clientData,
    companyData,
    isLoading,
    showLoading,
    searchStatus,
  } = useClientSearch({
    query: querySearchClient || "",
    isCompany,
    debounceTime: 500,
    minQueryLength: 3,
  });

  const handleSetClient = (client: Client | LegalEntity | SearchClient) => {
    setSelectedClient(client as Client | LegalEntity);
    setHasSelectedFromDropdown(true);

    // Actualizar el ownerId en el store
    const clientId = (client as any)?._id || (client as any)?.id;

    setData({
      ...data,
      owners: {
        ...data.owners,
        owner: { ...data.owners.owner, ownerId: clientId },
      },
    });
  };

  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Auto-buscar y seleccionar cliente cuando el query es un email válido completo
  useEffect(() => {
    if (!EMAIL_REGEX.test(querySearchClient ?? "")) return;

    let cancelled = false;

    findClientByEmail(querySearchClient, isCompany).then((result) => {
      if (cancelled || !result.found || !result.clientData) return;
      handleSetClient(result.clientData);
      setShowPropertyForm(true);
    });

    return () => {
      cancelled = true;
    };
  }, [querySearchClient, isCompany]);
  const { data: properties, refetch: propertiesRefetch } = getOwnerProperties;
  const formIsCreate = useForm<any>({
    mode: "onTouched",
    defaultValues: {},
  });
  const formSearchProperties = useForm<any>({
    mode: "onChange",
    defaultValues: {
      propertie: data.property.id,
    },
  });

  const allProperties = properties?.getOwnerRentalProperties?.map(
    (item: any) => {
      const address = [
        item.street,
        item.interiorNumber && `Int. ${item.interiorNumber}`,
        item.neighborhood,
        `C.P. ${item.postalCode}`,
        item.district,
        item.state,
      ]
        .filter(Boolean)
        .join(", ");

      return {
        value: item.id,
        label: address,
      };
    },
  );

  const selectedProperties = formSearchProperties.watch("propertie");
  const isCreate = formIsCreate.watch("isCreate");

  const isQueryFilled =
    (typeof querySearchClient === "string" &&
      querySearchClient.trim().length > 2) ||
    data?.id;

  // Determinar si debe mostrar el formulario PropertyExistent
  const shouldShowPropertyExistent =
    showPropertyForm ||
    hasSelectedFromDropdown ||
    (isQueryFilled &&
      (currentResult?.message === TypeSearchClient.CLIENT_NOT_FOUND ||
        currentResult?.message === TypeSearchClient.CLIENTS_NOT_FOUND ||
        currentResult?.message === TypeSearchClient.CLIENT_FOUND ||
        currentResult?.message === TypeSearchClient.CLIENTS_FOUND));

  useEffect(() => {
    const ownerId =
      propertyId ||
      (selectedClient && "_id" in selectedClient
        ? selectedClient._id
        : (selectedClient as any)?.id) ||
      data.owners.owner.ownerId;

    if (ownerId) {
      propertiesRefetch({
        ownerId,
      });
    }
  }, [propertyId, selectedClient, propertiesRefetch]);

  useEffect(() => {
    const value = Array.isArray(isCreate) ? isCreate[0] : isCreate;
    setIsCreateValue(value === "true");
  }, [isCreate]);

  // Función para activar validación desde afuera
  const triggerValidation = async () => {
    // Validar según el paso actual
    if (stepControl === 0) {
      // Primero, validar el formulario de PropertyExistent si existe
      if ((window as any).validatePropertyExistentForm) {
        const isFormValid = await (
          window as any
        ).validatePropertyExistentForm();

        // Si el formulario no es válido, ya se hizo scroll al campo con error
        if (!isFormValid) {
          const isCompany = data.owner.ownerType === OwnerEntityType.COMPANY;

          showToast({
            type: "warning",
            title: "Datos incompletos o inválidos",
            description: isCompany
              ? "Por favor, complete correctamente todos los campos requeridos de la empresa"
              : "Por favor, complete correctamente todos los campos requeridos del cliente",
          });
          return;
        }
      }

      // Validar según las condiciones del store
      if (!canAdvanceFromStep0) {
        const isCompany = data.owner.ownerType === OwnerEntityType.COMPANY;

        showToast({
          type: "warning",
          title: "Datos incompletos",
          description: isCompany
            ? "Debe seleccionar una empresa o completar los datos requeridos"
            : "Debe seleccionar un cliente o completar los datos requeridos",
        });
      }
    } else if (stepControl === 2) {
      // Validar el formulario de TransactionCreate
      if ((window as any).validateTransactionForm) {
        const isFormValid = await (window as any).validateTransactionForm();

        if (!isFormValid) {
          return; // La función ya mostró el toast y hizo scroll
        }
      }

      // Validar usando la lógica del store como respaldo
      if (!canAdvanceFromStep2) {
        const validation = validateStep2WithDetails();

        showToast({
          type: "warning",
          title: "Datos incompletos",
          description:
            validation.errors[0] ||
            "Complete todos los campos requeridos del arrendamiento",
        });
      }
    }
  };

  // Exponer la función de validación al componente padre
  useEffect(() => {
    (window as any).triggerClientValidation = triggerValidation;
  }, [
    stepControl,
    canAdvanceFromStep0,
    canAdvanceFromStep2,
    data.owner.ownerType,
    data.owners.owner.ownerId,
    validateStep2WithDetails,
    showToast,
  ]);

  // Sincronizar el formulario con los datos del store cuando se carga una operación DRAFT
  useEffect(() => {
    if (
      data.property.id &&
      data.property.id !== formSearchProperties.getValues("propertie")
    ) {
      formSearchProperties.setValue("propertie", data.property.id, {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
  }, [data.property.id, formSearchProperties]);

  // Actualizar el store cuando se selecciona una propiedad en el formulario
  useEffect(() => {
    const value = Array.isArray(selectedProperties)
      ? selectedProperties[0]
      : selectedProperties;

    if (value && value !== data.property.id) {
      setIdProperty(value);
    }
  }, [selectedProperties, data.property.id, setIdProperty]);

  const renderStep0 = () => (
    <>
      <div className="w-full">
        {stepControl === 0 && (
          <AtTypographic level="p" color="neutral1">
            Buscar usuario
          </AtTypographic>
        )}
      </div>
      {stepControl === 0 && (
        <div className="flex w-full">
          <div className="mt-4 w-full">
            <OrForm
              form={formSearchClient}
              inputs={[
                {
                  type: "component",
                  name: "query",
                  component: OwnerEmailComboInput,
                  componentProps: {
                    typeClient: isCompany ? TypeUser.COMPANY : TypeUser.USER,
                    ownerIdFieldName: "ownerId",
                    showSearchFeedback: true,
                    roleLabel: "propietario",
                    onSearchStatusChange: setEmailSearchStatus,
                    onRequestAccess: () => {},
                    onCompleteWithData: (client: any) => {
                      handleSetClient(client);
                      setShowPropertyForm(true);
                    },
                    onRequestOwnerData: () => setOpenModalCompleteData(true),
                    onShare: () => setOpenShere(true),
                    onClientSelected: () => {
                      setHasSelectedFromDropdown(true);
                      setShowPropertyForm(true);
                    },
                    onClientDeselected: () => {
                      setHasSelectedFromDropdown(false);
                      // No ocultar el formulario al deseleccionar: el usuario
                      // sigue pudiendo capturar los datos manualmente. Ocultarlo
                      // aquí causaba que al hacer click en los campos se cerrara.
                    },
                    onSearchComplete: (
                      hasResults: boolean,
                      searchPerformed: boolean,
                    ) => {
                      // Mostrar el formulario si se realizó una búsqueda (con o sin resultados)
                      if (searchPerformed) {
                        setShowPropertyForm(true);
                      }
                    },
                  },
                  labeled: {
                    label: {
                      title: isCompany
                        ? "Correo de la empresa"
                        : "Correo del propietario",
                      color: "neutral1",
                    },
                    required: true,
                  },
                  rules: {
                    required: "El correo es requerido",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Ingresa un correo válido",
                    },
                  },
                },
              ]}
            />
          </div>
        </div>
      )}
      {shouldShowPropertyExistent && (
        <PropertyExistent
          client={isCompany ? companyData?.[0] : clientData?.[0]}
          prefillClient={selectedClient}
          setPrefillClient={() => setSelectedClient(null)}
        />
      )}
    </>
  );

  const renderStep1 = () => (
    <div className="flex flex-col gap-2">
      <AtTypographic level="h3" color="neutral1">
        Información general del inmueble
      </AtTypographic>

      <div className="flex flex-col w-full">
        {properties ? (
          <>
            <AtTypographic level="p">
              Elija una propiedad existente
            </AtTypographic>
            <div className="flex flex-col gap-2 w-full">
              <div className="relative">
                <OrForm
                  form={formSearchProperties}
                  inputs={[
                    {
                      type: "select",
                      name: "propertie",
                      variant: "bordered",
                      required: true,
                      options: allProperties,
                    },
                  ]}
                />

                {data.property.id && (
                  <button
                    type="button"
                    onClick={() => {
                      formSearchProperties.setValue("propertie", null, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                      setData({
                        ...data,
                        property: {
                          ...data.property,
                          id: null,
                        },
                      });
                    }}
                    className="top-[60%] right-4 absolute bg-light-neutral9 rounded-lg w-6 h-6 text-light-neutral4 hover:text-light-neutral1 -translate-y-[108%]"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <AtTypographic level="p" className="pb-2">
              No se encontraron propiedades vinculadas al cliente
            </AtTypographic>
          </>
        )}
        <div className="">
          <OrForm inputs={inputsIsCreate} form={formIsCreate} />
        </div>
      </div>

      {!data?.property?.id && isCreateValue && (
        <PropertyCreate inputs={inputsCreatePropertyTransition} />
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="flex flex-col gap-2">
      <AtTypographic level="h3" color="neutral1">
        Condiciones del arrendamiento
      </AtTypographic>

      <TransactionCreate />
    </div>
  );

  return (
    <div>
      {shouldShowPropertyExistent && (
        <div className="mb-4">
          <Stepper
            setStepControl={setStepControl}
            activeStep={stepControl}
            steps={stepsControlValues}
          />
        </div>
      )}
      <div className="overflow-y-hidden">
        {stepControl === 0 && renderStep0()}
        {stepControl === 1 && renderStep1()}
        {stepControl === 2 && renderStep2()}
        <CustomModal
          title="Solicitar al propietario que complete sus datos"
          description="Se le enviará un correo al propietario con el formulario para que complete sus datos personales y del arrendamiento"
          inputLabel="Correo electrónico"
          inputPlaceholder="Ingresa el correo electrónico del propietario"
          cancelButtonText="Cancelar"
          confirmButtonText="Solicitar datos"
          onConfirm={handleRequestOwnerData}
          open={openModalCompleteData}
          onClose={() => setOpenModalCompleteData(false)}
        />
        <ShareModal
          onClose={() => setOpenShere(false)}
          open={openShere}
          email={querySearchClient}
          typeOfProspect={TypeOfProspect.OWNER}
          personType={isCompany ? PersonType.MORAL : PersonType.FISICA}
        />
      </div>
    </div>
  );
};

export default StepBodyClient;
