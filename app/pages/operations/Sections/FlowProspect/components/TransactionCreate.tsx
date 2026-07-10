import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { OrForm, OrFormProps } from "~/lib/atomic/organisms";
import { CustomModal } from "./DataProperty";
import ShareModal from "./ShareModal";
import { useTransactionStore } from "~/store/TransactionStore";
import { PropertyType } from "~/api/property/types";
import {
  LeaseDetailsInput,
  MaintenanceFeeIncludedType,
} from "~/api/transactions/types";
import { useStepValidation } from "../hooks/useStepValidation";
import { useToast } from "~/hooks";

const TransactionCreate = () => {
  const { setData, data } = useTransactionStore();
  const { validateStep2WithDetails } = useStepValidation();
  const { showToast } = useToast();

  const [openModalCompleteData, setOpenModalCompleteData] =
    useState<boolean>(false);
  const [openShere, setOpenShere] = useState<boolean>(false);
  const [forceUpdate, setForceUpdate] = useState(0);

  // Memoizar los defaultValues para evitar re-creación del form
  const defaultValues = useMemo(() => {
    const defaults = {
      monthlyRent: undefined,
      durationInMonths: 12,
      propertyUse: undefined,
      specificUse: "",
      securityDeposit: {
        isRequired: false,
        amount: undefined,
        additional: undefined,
      },
      customClauses: {
        useOfCommonAreas: true,
        parking: true,
        lateFees: true,
        petsAllowed: true,
        attachInventory: true,
        noParkingNumber: true,
        maintenanceFeeIncluded: MaintenanceFeeIncludedType.NOT_INCLUDED,
        monthlyPercentage: undefined,
        parkingSpaceNumber: undefined,
        maintenanceAmount: undefined,
        otherSpecifications: undefined,
      },
    };

    return defaults;
  }, []);

  const form = useForm<LeaseDetailsInput>({
    mode: "all", // Cambiar a "all" para mostrar errores inmediatamente cuando se marcan como touched
    defaultValues: defaultValues
      ? defaultValues
      : {
          securityDeposit: {
            isRequired: true,
          },
          customClauses: {
            useOfCommonAreas: true,
            attachInventory: true,
            lateFees: true,
            parking: true,
            petsAllowed: true,
            maintenanceFeeIncluded: MaintenanceFeeIncludedType.NOT_INCLUDED,
          },
        },
  });

  const lateFees = form.watch("customClauses.lateFees");
  const monthlyPercentage = form.watch("customClauses.monthlyPercentage");
  const parking = form.watch("customClauses.parking");
  const parkingSpaceNumber = form.watch("customClauses.parkingSpaceNumber");
  const noParkingNumber = form.watch("customClauses.noParkingNumber");
  const maintenanceFeeIncluded = form.watch(
    "customClauses.maintenanceFeeIncluded"
  );
  const maintenanceAmount = form.watch("customClauses.maintenanceAmount");
  const useOfCommonAreas = form.watch("customClauses.useOfCommonAreas");
  const petsAllowed = form.watch("customClauses.petsAllowed");
  const attachInventory = form.watch("customClauses.attachInventory");
  const otherSpecifications = form.watch("customClauses.otherSpecifications");

  const additional = form.watch("securityDeposit.additional");
  const amount = form.watch("securityDeposit.amount");
  const isRequired = form.watch("securityDeposit.isRequired");

  const monthlyRent = form.watch("monthlyRent");
  const startDate = form.watch("startDate");
  const durationInMonths = form.watch("durationInMonths");
  const propertyUse = form.watch("propertyUse");
  const specificUse = form.watch("specificUse");

  // Cargar datos iniciales del store al montar el componente
  useEffect(() => {
    if (data?.leaseDetails) {
      const leaseDetails = data.leaseDetails;

      // Cargar todos los valores iniciales
      form.reset({
        monthlyRent: leaseDetails.monthlyRent || data.rental?.amount || undefined,
        durationInMonths: leaseDetails.durationInMonths || 12,
        propertyUse:
          leaseDetails.propertyUse || data?.property?.PropertyType || undefined,
        specificUse: leaseDetails.specificUse || "",
        securityDeposit: {
          isRequired: leaseDetails.securityDeposit?.required ?? false,
          amount: leaseDetails.securityDeposit?.amount || undefined,
          additional: leaseDetails.securityDeposit?.additional || undefined,
        },
        customClauses: {
          useOfCommonAreas:
            leaseDetails.customClauses?.useOfCommonAreas !== undefined
              ? leaseDetails.customClauses.useOfCommonAreas
              : true,
          parking:
            leaseDetails.customClauses?.parking !== undefined
              ? leaseDetails.customClauses.parking
              : true,
          lateFees:
            leaseDetails.customClauses?.lateFees !== undefined
              ? leaseDetails.customClauses.lateFees
              : true,
          petsAllowed:
            leaseDetails.customClauses?.petsAllowed !== undefined
              ? leaseDetails.customClauses.petsAllowed
              : true,
          attachInventory:
            leaseDetails.customClauses?.attachInventory !== undefined
              ? leaseDetails.customClauses.attachInventory
              : true,
          noParkingNumber:
            leaseDetails.customClauses?.noParkingNumber !== undefined
              ? leaseDetails.customClauses.noParkingNumber
              : true,
          maintenanceFeeIncluded:
            leaseDetails.customClauses?.maintenanceFeeIncluded ||
            MaintenanceFeeIncludedType.NOT_INCLUDED,
          monthlyPercentage:
            leaseDetails.customClauses?.monthlyPercentage !== undefined
              ? leaseDetails.customClauses.monthlyPercentage
              : undefined,
          parkingSpaceNumber:
            leaseDetails.customClauses?.parkingSpaceNumber !== undefined
              ? leaseDetails.customClauses.parkingSpaceNumber
              : undefined,
          maintenanceAmount:
            leaseDetails.customClauses?.maintenanceAmount !== undefined
              ? leaseDetails.customClauses.maintenanceAmount
              : undefined,
          otherSpecifications:
            leaseDetails.customClauses?.otherSpecifications !== undefined
              ? leaseDetails.customClauses.otherSpecifications
              : undefined,
        },
      });
    }
  }, []); // Solo ejecutar al montar

  // Crear una referencia estable para el ID de la transacción para detectar cambios reales
  const transactionIdRef = useRef(data?.id);

  // Solo actualizar cuando cambie la transacción (no en cada cambio de leaseDetails)
  useEffect(() => {
    if (
      data?.id &&
      data.id !== transactionIdRef.current &&
      data?.leaseDetails
    ) {
      transactionIdRef.current = data.id;

      const leaseDetails = data.leaseDetails;

      // Resetear todo el formulario con los nuevos datos
      form.reset({
        monthlyRent: leaseDetails.monthlyRent || data.rental?.amount || undefined,
        durationInMonths: leaseDetails.durationInMonths || 12,
        propertyUse:
          leaseDetails.propertyUse || data?.property?.PropertyType || undefined,
        specificUse: leaseDetails.specificUse || "",
        securityDeposit: {
          isRequired: leaseDetails.securityDeposit?.required ?? false,
          amount: leaseDetails.securityDeposit?.amount || undefined,
          additional: leaseDetails.securityDeposit?.additional || undefined,
        },
        customClauses: {
          useOfCommonAreas:
            leaseDetails.customClauses?.useOfCommonAreas !== undefined
              ? leaseDetails.customClauses.useOfCommonAreas
              : true,
          parking:
            leaseDetails.customClauses?.parking !== undefined
              ? leaseDetails.customClauses.parking
              : true,
          lateFees:
            leaseDetails.customClauses?.lateFees !== undefined
              ? leaseDetails.customClauses.lateFees
              : true,
          petsAllowed:
            leaseDetails.customClauses?.petsAllowed !== undefined
              ? leaseDetails.customClauses.petsAllowed
              : true,
          attachInventory:
            leaseDetails.customClauses?.attachInventory !== undefined
              ? leaseDetails.customClauses.attachInventory
              : true,
          noParkingNumber:
            leaseDetails.customClauses?.noParkingNumber !== undefined
              ? leaseDetails.customClauses.noParkingNumber
              : true,
          maintenanceFeeIncluded:
            leaseDetails.customClauses?.maintenanceFeeIncluded ||
            MaintenanceFeeIncludedType.NOT_INCLUDED,
          monthlyPercentage:
            leaseDetails.customClauses?.monthlyPercentage !== undefined
              ? leaseDetails.customClauses.monthlyPercentage
              : undefined,
          parkingSpaceNumber:
            leaseDetails.customClauses?.parkingSpaceNumber !== undefined
              ? leaseDetails.customClauses.parkingSpaceNumber
              : undefined,
          maintenanceAmount:
            leaseDetails.customClauses?.maintenanceAmount !== undefined
              ? leaseDetails.customClauses.maintenanceAmount
              : undefined,
          otherSpecifications:
            leaseDetails.customClauses?.otherSpecifications !== undefined
              ? leaseDetails.customClauses.otherSpecifications
              : undefined,
        },
      });
    }
  }, [data?.id, data?.leaseDetails, data?.property?.PropertyType]);

  useEffect(() => {
    form.trigger("securityDeposit.amount");
  }, [monthlyRent, form]);

  // Función para validar el formulario desde afuera
  const triggerValidation = async () => {
    // Primero, marcar todos los campos como "touched" para que se muestren los errores
    const allFields = [
      "monthlyRent", // Requerido
      "startDate", // Opcional
      "durationInMonths", // Opcional
      "securityDeposit.isRequired",
      "securityDeposit.amount",
      "securityDeposit.additional",
      "propertyUse",
      "specificUse",
      "customClauses.lateFees",
      "customClauses.parking",
      "customClauses.monthlyPercentage",
      "customClauses.parkingSpaceNumber",
      "customClauses.maintenanceFeeIncluded",
      "customClauses.useOfCommonAreas",
      "customClauses.petsAllowed",
      "customClauses.attachInventory",
      "customClauses.otherSpecifications",
    ];

    // Agregar maintenanceAmount solo si está visible
    if (maintenanceFeeIncluded === MaintenanceFeeIncludedType.INCLUDED) {
      allFields.push("customClauses.maintenanceAmount");
    }

    // Marcar todos los campos como touched para mostrar errores
    allFields.forEach((field) => {
      form.setValue(field as any, form.getValues(field as any), {
        shouldTouch: true,
        shouldValidate: true,
      });
    });

    // Validar el formulario usando react-hook-form
    const isFormValid = await form.trigger();

    // Validar específicamente maintenanceAmount si está visible
    if (maintenanceFeeIncluded === MaintenanceFeeIncludedType.INCLUDED) {
      // Forzar que el campo se marque como touched
      const currentValue = form.getValues("customClauses.maintenanceAmount");
      form.setValue("customClauses.maintenanceAmount", currentValue, {
        shouldTouch: true,
        shouldValidate: true,
        shouldDirty: true,
      });

      await form.trigger("customClauses.maintenanceAmount");

      // Forzar re-render del formulario para mostrar errores
      form.formState.isValid; // Acceder a isValid para forzar actualización
      setForceUpdate((prev) => prev + 1); // Forzar re-render del componente
    }

    if (!isFormValid) {
      // Obtener el primer campo con error
      const errors = form.formState.errors;

      // Función recursiva para encontrar el primer error en objetos anidados
      const findFirstErrorField = (
        errorObj: any,
        prefix = ""
      ): string | null => {
        for (const [key, value] of Object.entries(errorObj)) {
          const fieldPath = prefix ? `${prefix}.${key}` : key;

          if (value && typeof value === "object" && "message" in value) {
            return fieldPath;
          } else if (value && typeof value === "object") {
            const nestedError = findFirstErrorField(value, fieldPath);
            if (nestedError) return nestedError;
          }
        }
        return null;
      };

      const firstErrorField = findFirstErrorField(errors);

      if (firstErrorField) {
        // Hacer scroll al primer campo con error
        // Intentar múltiples veces con diferentes delays para campos condicionales
        const attemptScroll = (attempt = 1, maxAttempts = 5) => {
          setTimeout(() => {
            const element = document.querySelector(
              `[name="${firstErrorField}"]`
            );

            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "center" });
              (element as HTMLElement).focus();
              return;
            }

            // Intentar con otros selectores posibles
            const alternativeSelectors = [
              `input[name="${firstErrorField}"]`,
              `select[name="${firstErrorField}"]`,
              `textarea[name="${firstErrorField}"]`,
              `[data-name="${firstErrorField}"]`,
              `[id*="${firstErrorField.replace(/\./g, "-")}"]`,
              `[name*="maintenanceAmount"]`,
              `[name*="maintenance"]`,
              `input[type="number"]`, // Como último recurso, buscar inputs de tipo number
            ];

            for (const selector of alternativeSelectors) {
              const altElement = document.querySelector(selector);
              if (altElement) {
                altElement.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
                (altElement as HTMLElement).focus();
                return;
              }
            }

            // Si no se encontró y aún hay intentos, reintentar
            if (attempt < maxAttempts) {
              attemptScroll(attempt + 1, maxAttempts);
            } else {
              // Como último recurso, hacer scroll al contenedor del formulario
              const formContainer = document.querySelector(".overflow-y-auto");
              if (formContainer) {
                formContainer.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }
            }
          }, attempt * 200); // Incrementar el delay en cada intento
        };

        attemptScroll();
      }

      showToast({
        type: "warning",
        title: "Datos incompletos o inválidos",
        description:
          "Por favor, complete correctamente todos los campos requeridos del arrendamiento",
      });
      return false;
    }

    // Validar usando la lógica del store
    const validation = validateStep2WithDetails();
    if (!validation.isValid) {
      if (validation.firstErrorField) {
        // Hacer scroll al primer campo con error
        setTimeout(() => {
          const element = document.querySelector(
            `[name="${validation.firstErrorField}"]`
          );
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
            (element as HTMLElement).focus();
          }
        }, 100);
      }

      showToast({
        type: "warning",
        title: "Datos incompletos",
        description:
          validation.errors[0] || "Complete todos los campos requeridos",
      });
      return false;
    }

    return true;
  };

  // Exponer la función de validación al componente padre
  useEffect(() => {
    (window as any).validateTransactionForm = triggerValidation;
  }, [triggerValidation]);

  const inputsCreateTransition: OrFormProps["inputs"] = useMemo(() => {
    const result = [
      {
        type: "label",
        name: "",
        info: {
          title: "Datos del arrendamiento",
          className: "text-sm font-semibold text-light-neutral2",
        },
      },
      [
        {
          type: "number",
          name: "monthlyRent",
          placeholder: "Renta mensual",
          variant: "bordered",
          labeled: {
            label: {
              title: "Renta mensual",
            },
            required: true,
          },
          rules: {
            required: "La renta mensual es requerida",
            min: {
              value: 1,
              message: "La renta mensual debe ser mayor a 0",
            },
          },
        },
        {
          type: "date",
          name: "startDate",
          variant: "bordered",
          labeled: {
            label: {
              title: "Fecha de inicio",
            },
            required: false,
          },
        },
        {
          type: "number",
          name: "durationInMonths",
          variant: "bordered",
          placeholder: "Número de meses del arrendamiento",
          labeled: {
            label: {
              title: "Duración del arrendamiento",
            },
            required: false,
          },
          rules: {
            min: {
              value: 1,
              message: "La duración debe ser al menos 1 mes",
            },
          },
        },
      ],
      {
        type: "radio",
        name: "securityDeposit.isRequired",
        labeled: {
          label: {
            title: "Depósito en garantía",
          },
          required: true,
        },

        defaultValue: true,
        options: [
          { value: true, label: "Sí" },
          { value: false, label: "No" },
        ],
      },
      ...(isRequired
        ? [
            [
              {
                type: "number",
                name: "securityDeposit.amount",
                variant: "bordered",
                labeled: {
                  label: { title: "Monto del depósito" },
                  required: true,
                },
                rules: {
                  required: "El monto del depósito es requerido",
                  min: {
                    value: 1,
                    message: "El monto del depósito debe ser mayor a 0",
                  },
                  validate: (value: any) => {
                    const deposit = Number(value);
                    const rentValue = Number(monthlyRent);
                    if (!rentValue || !deposit) return true;

                    return (
                      deposit <= rentValue ||
                      "El monto del depósito no puede ser mayor a un mes de renta."
                    );
                  },
                },
              },
              {
                type: "number",
                name: "securityDeposit.additional",
                variant: "bordered",
                labeled: {
                  label: { title: "Depósito adicional" },
                  required: false,
                },
              },
            ],
          ]
        : []),
      {
        type: "label",
        name: "",
        info: {
          title: "Uso del inmueble",
          className: "text-sm font-semibold text-light-neutral2",
        },
      },
      [
        {
          type: "select",
          name: "propertyUse",
          variant: "bordered",
          labeled: {
            label: {
              title: "Destino o tipo de inmueble",
            },
            required: false,
          },
          options: [
            { value: PropertyType.GARAGE, label: "Bodega" },
            { value: PropertyType.HOME, label: "Casa habitacional" },
            { value: PropertyType.LOCAL, label: "Local comercial" },
            { value: PropertyType.OFFICE, label: "Oficina" },
            { value: PropertyType.COMMERCIAL, label: "Comercial" },
          ],
        },
        {
          type: "text",
          name: "specificUse",
          variant: "bordered",
          labeled: {
            label: {
              title: "Uso exacto que se le dará",
            },
            required: false,
          },
        },
      ],
      {
        type: "label",
        name: "",
        info: {
          title: "Datos para cláusulas personalizadas",
          className: "text-sm font-semibold text-light-neutral2",
        },
      },
      [
        {
          type: "radio",
          name: "customClauses.lateFees",
          labeled: {
            label: { title: "Intereses moratorios" },
            required: true,
          },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.parking",
          labeled: {
            label: { title: "Estacionamiento" },
            required: true,
          },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
      ],
      [
        lateFees
          ? {
              type: "text",
              name: "customClauses.monthlyPercentage",
              variant: "bordered",
              labeled: {
                label: { title: "Porcentaje mensual" },
                required: true,
              },
              rules: {
                required:
                  "El porcentaje mensual es requerido cuando hay intereses moratorios",
                pattern: {
                  value: /^[0-9]+(\.[0-9]+)?$/,
                  message: "Ingrese un porcentaje válido (ej: 2.5)",
                },
              },
            }
          : {
              type: "black",
              name: "black1",
            },
        parking
          ? {
              type: "text",
              name: "customClauses.parkingSpaceNumber",
              variant: "bordered",
              labeled: {
                label: {
                  title: "Número, letra o identificación del cajón",
                },
                required: true,
              },
              rules: {
                required:
                  "El número de cajón es requerido cuando hay estacionamiento",
                minLength: {
                  value: 1,
                  message: "Debe ingresar al menos un carácter",
                },
              },
            }
          : { type: "black", name: "black2" },
      ].filter(Boolean),
      {
        type: "radio",
        name: "customClauses.maintenanceFeeIncluded",
        labeled: {
          label: {
            title: "Cuota de mantenimiento incluida dentro de la renta",
          },
          required: true,
        },

        defaultValue: MaintenanceFeeIncludedType.NOT_INCLUDED,
        options: [
          { value: MaintenanceFeeIncludedType.INCLUDED, label: "Incluido" },
          {
            value: MaintenanceFeeIncludedType.NOT_INCLUDED,
            label: "No incluido",
          },
          {
            value: MaintenanceFeeIncludedType.NO_MAINTENANCE,
            label: "Sin mantenimiento",
          },
        ],
      },
      // Campo de monto de mantenimiento - VERSIÓN CONDICIONAL CORRECTA
      ...(maintenanceFeeIncluded === MaintenanceFeeIncludedType.INCLUDED
        ? [
            {
              type: "number",
              name: "customClauses.maintenanceAmount",
              variant: "bordered",
              labeled: {
                label: {
                  title: "Monto del mantenimiento",
                },
                required: true,
              },
              rules: {
                required:
                  "El monto del mantenimiento es requerido cuando está incluido",
                min: {
                  value: 1,
                  message: "El monto del mantenimiento debe ser mayor a 0",
                },
              },
            },
          ]
        : []),
      [
        {
          type: "radio",
          name: "customClauses.useOfCommonAreas",
          labeled: {
            label: {
              title: "Uso de áreas comunes",
            },
            required: true,
          },

          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.petsAllowed",
          labeled: {
            label: {
              title: "Acepta mascotas",
            },
            required: true,
          },

          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.attachInventory",
          labeled: {
            label: {
              title: "Anexa inventario",
            },
            required: true,
          },

          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
      ],
      {
        type: "text",
        name: "customClauses.otherSpecifications",
        variant: "bordered",
        placeholder: "Indique cualquier otra especificación del inmueble",
        labeled: {
          label: {
            title: "Otras especificaciones",
          },
          required: false,
        },
      },
    ];

    return result;
  }, [
    isRequired,
    lateFees,
    parking,
    maintenanceFeeIncluded,
    noParkingNumber,
    forceUpdate,
  ]);

  // Usar un debounce para evitar actualizaciones constantes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setData((prev) => ({
        ...prev,
        leaseDetails: {
          durationInMonths: durationInMonths
            ? Number(durationInMonths)
            : undefined,
          monthlyRent: monthlyRent ? Number(monthlyRent) : undefined,
          propertyUse:
            propertyUse ||
            prev.leaseDetails?.propertyUse ||
            prev.property?.PropertyType,
          specificUse: specificUse || "",
          startDate: startDate || prev.leaseDetails?.startDate || "",
          securityDeposit: {
            additional: additional ? Number(additional) : undefined,
            amount: amount ? Number(amount) : undefined,
            required: typeof isRequired === "boolean" ? isRequired : false,
          },
          customClauses: {
            parking: parking ?? true,
            otherSpecifications: otherSpecifications || "",
            attachInventory: attachInventory ?? true,
            parkingSpaceNumber: parkingSpaceNumber || "",
            lateFees: lateFees ?? true,
            monthlyPercentage: monthlyPercentage || "",
            maintenanceFeeIncluded:
              maintenanceFeeIncluded || MaintenanceFeeIncludedType.NOT_INCLUDED,
            maintenanceAmount: maintenanceAmount
              ? Number(maintenanceAmount)
              : undefined,
            noParkingNumber: noParkingNumber ?? true,
            useOfCommonAreas: useOfCommonAreas ?? true,
            petsAllowed: petsAllowed ?? true,
          },
        },
      }));
    }, 300); // Debounce de 300ms

    return () => clearTimeout(timeoutId);
  }, [
    lateFees,
    monthlyPercentage,
    parking,
    parkingSpaceNumber,
    noParkingNumber,
    maintenanceFeeIncluded,
    maintenanceAmount,
    useOfCommonAreas,
    petsAllowed,
    attachInventory,
    otherSpecifications,
    additional,
    amount,
    isRequired,
    monthlyRent,
    startDate,
    durationInMonths,
    propertyUse,
    specificUse,
    setData,
  ]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="pr-2">
          <OrForm
            key={`form-stable-${maintenanceFeeIncluded}`}
            inputs={inputsCreateTransition}
            form={form}
          />
        </div>
      </div>
      <CustomModal
        title="Solicitar al propietario que complete sus datos"
        description="Se le enviará un correo al propietario con el formulario para que complete sus datos personales y del arrendamiento"
        inputLabel="Correo electrónico"
        inputPlaceholder="Ingresa el correo electrónico del propietario"
        cancelButtonText="Cancelar"
        confirmButtonText="Solicitar datos"
        onConfirm={() => {}}
        open={openModalCompleteData}
        onClose={() => setOpenModalCompleteData(false)}
      />
      <ShareModal onClose={() => setOpenShere(false)} open={openShere} />
    </div>
  );
};
export default TransactionCreate;
