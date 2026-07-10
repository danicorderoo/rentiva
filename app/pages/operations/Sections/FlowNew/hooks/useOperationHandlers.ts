import { useState } from "react";
import { useTransactionStore } from "~/store/TransactionStore";
import { useOwner, useProperty, useToast } from "~/hooks";
import { buildFisicOwnerInput } from "../utils/buildOwnerInput";
import {
  OwnerEntityRefEnum,
  PropertyTypeEnum,
  PropertyAvailability,
  TypeSearchClient,
} from "~/api/property/types";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import { MaintenanceFeeIncludedType } from "~/api/transactions/types";
import { useStepValidation } from "./useStepValidation";

export const useOperationHandlers = () => {
  const [createClientLoading, setCreateClientLoading] = useState(false);
  const [createPropertyLoading, setCreatePropertyLoading] = useState(false);

  const { createBasicProperty } = useProperty();
  const { createFisicOwner, createMoralOwner } = useOwner();
  const { showToast } = useToast();
  const {
    validateStep0,
    validateStep1,
    validateStep1WithDetails,
    validateStep2WithDetails,
  } = useStepValidation();

  const {
    stepControl,
    setStepControl,
    data,
    setIdOwner,
    setPropertyId,
    client,
    propertyId,
    property,
    setIdProperty,
  } = useTransactionStore();

  const handleCreateClient = async () => {
    try {
      const isInvalid = validateStep0();

      if (isInvalid) {
        if ((window as any).triggerClientValidation) {
          (window as any).triggerClientValidation();
        }
        showToast({
          type: "warning",
          title: "Datos incompletos",
          description: "Complete todos los campos requeridos del cliente",
        });
        return;
      }

      // Bloquear el avance si el correo capturado pertenece a un usuario
      // existente sin resolver: evita crear duplicados y el error interno
      // del backend ("El correo electrónico ya se encuentra registrado").
      const emailSearchStatus = (
        window as any
      ).getClientEmailSearchStatus?.() as TypeSearchClient | null | undefined;
      const hasLinkedClient =
        !!data.owners.owner.ownerId || !!(client as any)?.id;

      if (emailSearchStatus === TypeSearchClient.REGISTERED_ELSEWHERE) {
        showToast({
          type: "warning",
          title: "Usuario registrado en otra inmobiliaria",
          description:
            "Solicita el permiso de edición y espera la autorización del propietario antes de continuar.",
        });
        return;
      }

      if (
        !hasLinkedClient &&
        (emailSearchStatus === TypeSearchClient.CLIENT_FOUND ||
          emailSearchStatus === TypeSearchClient.CLIENTS_FOUND)
      ) {
        showToast({
          type: "warning",
          title: "Este usuario ya existe en su inmobiliaria",
          description:
            'Selecciónalo en la lista o usa "Completar con sus datos" para continuar sin duplicarlo.',
        });
        return;
      }

      setCreateClientLoading(true);
      if (!client) {
        throw new Error("Client data is required");
      }

      const asertaCaseId = data.asertaCaseId ?? undefined;

      if (data.owner.ownerType === OwnerEntityEnum.COMPANY) {
        const clientData = client as any;
        const clientId = clientData.id || client?.id || "";
        const mutationInput = {
          clientId: clientId,
          address: {
            street: clientData.data?.address?.street || "",
            number: clientData.data?.address?.number || "",
            interior: clientData.data?.address?.interior || "",
            zip: clientData.data?.address?.zip || "",
            neighbor: clientData.data?.address?.neighbor || "",
            territorialDivision:
              clientData.data?.address?.territorialUnit || "",
            state: clientData.data?.address?.state || "",
            province: clientData.data?.address?.province || "",
            country: "Mexico",
            city: clientData.data?.address?.city || "",
          },
          basicData: {
            name: clientData.data?.basicData?.name || "",
            legalName: clientData.data?.basicData?.legalName || "",
            email: clientData.data?.basicData?.email || "",
            phone: clientData.data?.basicData?.phone || "",
            localPhone: clientData.data?.basicData?.localPhone || "",
          },
          bankDetails: {
            bankName: clientData.data?.bank?.bankName || "",
            accountNumber: clientData.data?.bank?.accountNumber || "",
            CLABE: clientData.data?.bank?.CLABE || "",
            holder: clientData.data?.bank?.accountHolder || "",
          },
          representatives: [
            // Representante principal
            ...(clientData.data?.representatives
              ? [
                  {
                    name: clientData.data.representatives.name || "",
                    surename: clientData.data.representatives.surename || "",
                    rfc: clientData.data.representatives.rfc || "",
                    phone: clientData.data.representatives.phone || "",
                    localPhone:
                      clientData.data.representatives.localPhone || "",
                  },
                ]
              : []),
            // Representantes adicionales
            ...(clientData.coRepresentatives || []),
          ],
          documents: {},
          isCashPayment: clientData.isCashPayment || false,
          ...(asertaCaseId ? { asertaCaseId } : {}),
        };

        const response = await createMoralOwner[0]({
          variables: {
            input: mutationInput,
          },
        });
        const ownerId = response?.data?.createMoralOwner?.owner;
        response.data && setIdOwner(ownerId!);
        response.data &&
          setPropertyId(response?.data?.createMoralOwner?.clientId || "");
      } else {
        const fisicInput = buildFisicOwnerInput(client);
        if (asertaCaseId) {
          const data = fisicInput.owner.data as any;
          // When asertaCase is present, null fields must be sent as "" instead of null
          if (data) {
            for (const key of Object.keys(data)) {
              if (data[key] === null) data[key] = "";
            }
            if (data.address) {
              for (const key of Object.keys(data.address)) {
                if (data.address[key] === null) data.address[key] = "";
              }
            }
          }
          fisicInput.owner.data = {
            ...data,
            idAsertaCase: asertaCaseId,
          } as any;
        }
        const response = await createFisicOwner[0]({
          variables: { input: fisicInput },
        });
        const ownerId = response?.data?.createFisicOwner?.owner;
        response.data && setIdOwner(ownerId!);
        response.data &&
          setPropertyId(response?.data?.createFisicOwner?.clientId);
      }
      !isInvalid &&
        setStepControl(useTransactionStore.getState().stepControl + 1);
    } catch (error: any) {
      console.error("Error creating client:", error);
      // Mostrar el error del backend en la UI (ej. "El correo electrónico ya
      // se encuentra registrado") en vez de dejarlo solo en consola.
      const message =
        error?.graphQLErrors?.[0]?.message ||
        (typeof error?.message === "string" && error.message) ||
        "Ocurrió un error al crear el cliente. Intenta de nuevo.";
      showToast({
        type: "danger",
        title: "No se pudo continuar",
        description: message,
      });
    } finally {
      setCreateClientLoading(false);
    }
  };

  const handleAdvanceFromStep1 = async () => {
    // Si ya hay una propiedad seleccionada, avanzar directamente
    if (data.property.id) {
      setStepControl(stepControl + 1);
      return;
    }

    // Primero, validar el formulario de PropertyCreate si existe
    if ((window as any).validatePropertyCreateForm) {
      try {
        const isFormValid = await (window as any).validatePropertyCreateForm();

        // Si el formulario no es válido, ya se hizo scroll al campo con error
        if (!isFormValid) {
          showToast({
            type: "warning",
            title: "Datos incompletos o inválidos",
            description:
              "Por favor, complete correctamente todos los campos requeridos de la propiedad",
          });
          return;
        }
      } catch (error) {
        console.warn("Error validating property form:", error);
        // Continuar con validación del store como fallback
      }
    }

    // Validar campos del formulario usando la lógica del store
    const validation = validateStep1WithDetails();

    if (!validation.isValid) {
      // Mostrar toast con errores usando Hero UI
      showToast({
        type: "warning",
        title: "Campos requeridos",
        description: validation.errors.join(", "),
      });

      // Hacer focus al primer campo con error
      if (validation.firstErrorField) {
        setTimeout(() => {
          const fieldElement = document.querySelector(
            `[name="${validation.firstErrorField}"]`,
          ) as HTMLElement;
          if (fieldElement) {
            fieldElement.focus();
            fieldElement.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
          }
        }, 100);
      }

      return;
    }

    // Si la validación pasa, crear la propiedad y luego avanzar al siguiente step
    await handleCreateProperty();
  };

  const handleCreateProperty = async () => {
    try {
      setCreatePropertyLoading(true);
      if (data.property.id) return;

      if (!property?.data) {
        throw new Error("Property data is required");
      }

      const ownerType =
        data?.owner?.ownerType === OwnerEntityEnum.COMPANY
          ? OwnerEntityRefEnum.Company
          : OwnerEntityRefEnum.User;

      const response = await createBasicProperty[0]({
        variables: {
          data: {
            owner: propertyId || data.owners.owner.ownerId || null,
            ownerType,
            type: (data?.property?.PropertyType as PropertyTypeEnum) || null,
            area: property?.data?.area ? String(property.data.area) : null,
            rooms: property?.data?.rooms ? Number(property.data.rooms) : null,
            bathrooms: property?.data?.bathrooms
              ? Number(property.data.bathrooms)
              : null,
            gasType: property?.data?.gasType || null,
            independentServiceRoom:
              property?.data?.independentServiceRoom || null,
            serviceProofFile: null,
            asertaCaseId: data.asertaCaseId || null,
            finVigenciaContrato: null,
            finVigenciaGarantia: null,
            inicioVigenciaContrato: null,
            inicioVigenciaGarantia: null,
            address: {
              street: property?.data?.address?.street || null,
              district: property?.data?.address?.district || null,
              interiorNumber: property?.data?.address?.interiorNumber || null,
              postalCode: property?.data?.address?.postalCode || null,
              neighborhood: property?.data?.address?.neighborhood || null,
              state: property?.data?.address?.state || null,
              externalNumber: property?.data?.address?.externalNumber || null,
            },
          },
        },
      });

      if (response.data?.createBasicProperty?.propertyId) {
        setIdProperty(response.data.createBasicProperty.propertyId);
        setStepControl(stepControl + 1);
      } else {
        showToast({
          type: "danger",
          title: "Error",
          description: "No se pudo crear el inmueble, intente de nuevo",
        });
      }
    } catch (error) {
      console.error("Error creating property:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: "Ocurrió un error al crear el inmueble",
      });
    } finally {
      setCreatePropertyLoading(false);
    }
  };

  const handleValidateAndCreateTransaction = async () => {
    // Primero, validar el formulario de TransactionCreate si existe
    if ((window as any).validateTransactionForm) {
      try {
        const isFormValid = await (window as any).validateTransactionForm();

        if (!isFormValid) {
          return; // La función ya mostró el toast y hizo scroll
        }
      } catch (error) {
        console.warn("Error validating transaction form:", error);
        // Continuar con validación del store como fallback
      }
    }

    // Validar usando la lógica del store como respaldo
    const validation = validateStep2WithDetails();

    if (!validation.isValid) {
      if (validation.firstErrorField) {
        // Hacer scroll al primer campo con error
        const element = document.querySelector(
          `[name="${validation.firstErrorField}"]`,
        );
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
          (element as HTMLElement).focus();
        }
      }

      showToast({
        type: "warning",
        title: "Datos incompletos",
        description:
          validation.errors[0] ||
          "Complete todos los campos requeridos del arrendamiento",
      });
      return;
    }

    // Si la validación pasa, ejecutar la función original de crear transacción
    // Esta función será pasada desde useTransitionsPage
    if ((window as any).executeCreateTransaction) {
      try {
        (window as any).executeCreateTransaction();
      } catch (error) {
        console.error("Error executing create transaction:", error);
        showToast({
          type: "danger",
          title: "Error",
          description: "Ocurrió un error al crear la transacción",
        });
      }
    } else {
      console.warn("executeCreateTransaction function not found");
      showToast({
        type: "warning",
        title: "Error de configuración",
        description: "No se pudo ejecutar la creación de la transacción",
      });
    }
  };

  // se dejara para el caso que se necesite inahabilitar
  const disabledNextByStep: Record<number, boolean> = {
    0: false, // Step 0: Cliente - siempre habilitado
    1: false, // Step 1: Propiedad - siempre habilitado
    2: false, // Step 2: Transacción - siempre habilitado
  };

  const disabledNext = disabledNextByStep[stepControl] ?? false; // Cambiar a false por defecto

  return {
    handleCreateClient,
    handleCreateProperty,
    handleAdvanceFromStep1,
    handleValidateAndCreateTransaction,
    createClientLoading,
    createPropertyLoading,
    stepControl,
    disabledNext,
  };
};
