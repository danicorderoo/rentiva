import { useState } from "react";
import { useTransactionStore } from "~/store/TransactionStore";
import { useOwner, useProperty, useToast } from "~/hooks";
import { OwnerEntityRefEnum } from "~/api/property/types";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import { useStepValidation } from "./useStepValidation";

export const useProspectsHandlers = () => {
  const [createClientLoading, setCreateClientLoading] = useState(false);
  const [createPropertyLoading, setCreatePropertyLoading] = useState(false);

  const { createBasicProperty } = useProperty();
  const { createOwner, createMoralOwner } = useOwner();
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
        return;
      }

      setCreateClientLoading(true);
      if (!client) {
        throw new Error("Client data is required");
      }

      if (data.owner.ownerType === OwnerEntityEnum.COMPANY) {
        const clientData = client as any;
        const clientId = clientData.id || client?.id || "";
        const mutationInput = {
          clientId: clientId, // Usar el id detectado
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
        };

        const response = await createMoralOwner[0]({
          variables: {
            input: mutationInput,
          },
        });
        response.data && setIdOwner(response?.data?.createMoralOwner?.owner);
        response.data &&
          setPropertyId(response?.data?.createMoralOwner?.clientId || "");
      } else {
        const response = await createOwner[0]({
          variables: {
            input: {
              owner: {
                clientId: client?.id ? client?.id : "",
                basicData: {
                  name: client?.name || "",
                  surename: client?.surename || "",
                  email: client?.email || "",
                  phone: client?.phone || "",
                  localPhone: client?.localPhone || "",
                  nationality: client?.nationality || "",
                },
                address: {
                  address: {
                    street: client?.address?.street || "",
                    number: client?.address?.number || "",
                    city: client?.address?.city || "",
                    province: client?.address?.province || "",
                    country: "Mexico",
                    zip: client?.address?.zip || "",
                    neighbor: client?.address?.neighbor || "",
                    interior: client?.address?.interior || "",
                    state: client.address?.state || "",
                  },
                  territorialUnit: client?.address?.territorialUnit || "",
                },
                bankDetails: {
                  bankName: client?.bank?.bankName || "",
                  accountNumber: client?.bank?.accountNumber || "",
                  CLABE: client?.bank?.CLABE || "",
                  holder: client?.bank?.accountHolder || "",
                },
                isCashPayment: client?.bank?.isCashPayment || false,
              },
            },
          },
        });
        response.data && setIdOwner(response?.data?.createFisicOwner?.owner);
        response.data &&
          setPropertyId(response?.data?.createFisicOwner?.clientId);
      }
      !isInvalid && setStepControl(stepControl + 1);
    } catch (error) {
      console.error("Error creating client:", error);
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
            `[name="${validation.firstErrorField}"]`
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

      const response = await createBasicProperty[0]({
        variables: {
          data: {
            owner: propertyId || data.owners.owner.ownerId,
            address: {
              street: property?.data?.address?.street || null,
              district: property?.data?.address?.district || null,
              interiorNumber: property?.data?.address?.interiorNumber || null,
              postalCode: property?.data?.address?.postalCode || null,
              neighborhood: property?.data?.address?.neighborhood || null,
              state: property?.data?.address?.state || null,
              externalNumber: property.data.address.externalNumber || null,
            },
            area: property?.data?.area || null,
            rooms: Number(property?.data?.rooms) || 0,
            bathrooms: Number(property?.data?.bathrooms) || 0,
            gasType: property?.data?.gasType || null,
            independentServiceRoom:
              property?.data?.independentServiceRoom || null,
            ownerType:
              data?.owner?.ownerType === OwnerEntityEnum.COMPANY
                ? OwnerEntityRefEnum.Company
                : OwnerEntityRefEnum.User,
            serviceProofFile: null,
            type: data?.property?.PropertyType,
          },
        },
      });

      if (response.data?.createBasicProperty) {
        setIdProperty(response.data.createBasicProperty.propertyId);
      }
    } catch (error) {
      console.error("Error creating property:", error);
    } finally {
      setCreatePropertyLoading(false);
      setStepControl(stepControl + 1);
    }
  };

  const handleValidateAndCreateTransaction = async () => {
    // Primero, validar el formulario de TransactionCreate si existe
    if ((window as any).validateTransactionForm) {
      const isFormValid = await (window as any).validateTransactionForm();

      if (!isFormValid) {
        return; // La función ya mostró el toast y hizo scroll
      }
    }

    // Validar usando la lógica del store como respaldo

    const validation = validateStep2WithDetails();

    if (!validation.isValid) {
      if (validation.firstErrorField) {
        // Hacer scroll al primer campo con error
        const element = document.querySelector(
          `[name="${validation.firstErrorField}"]`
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
      (window as any).executeCreateTransaction();
    } else {
    }
  };

  // se dejara para el caso que se necesite inahabilitar
  const disabledNextByStep: Record<number, boolean> = {
    0: false,
    1: false,
    2: false,
  };

  const disabledNext = disabledNextByStep[stepControl] ?? true;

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
