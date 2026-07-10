import { useEffect, useMemo, useRef, useState } from "react";
import { getLocalTimeZone, today } from "@internationalized/date";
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
import { moneyRules } from "~/utils/validation";

const TransactionCreate = () => {
  const { setData, data } = useTransactionStore();
  const { validateStep2WithDetails } = useStepValidation();
  const { showToast } = useToast();

  const [openModalCompleteData, setOpenModalCompleteData] =
    useState<boolean>(false);
  const [openShere, setOpenShere] = useState<boolean>(false);
  const [forceUpdate, setForceUpdate] = useState(0);

  const defaultValues = useMemo(() => {
    const defaults = {
      monthlyRent: undefined,
      durationInMonths: 12,
      propertyUse: data.property.PropertyType,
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
  }, [data.property.PropertyType]);

  const form = useForm<LeaseDetailsInput>({
    mode: "all",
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
    "customClauses.maintenanceFeeIncluded",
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

  // Cargar datos iniciales del store al montar el componente, o cuando cambia la transacción
  useEffect(() => {
    if (data?.leaseDetails) {
      const leaseDetails = data.leaseDetails;

      const lateFeesVal =
        leaseDetails.customClauses?.lateFees !== undefined
          ? leaseDetails.customClauses.lateFees
          : true;
      const parkingVal =
        leaseDetails.customClauses?.parking !== undefined
          ? leaseDetails.customClauses.parking
          : true;

      // Usar setTimeout para asegurar que el reset ocurre después del render inicial
      setTimeout(() => {
        form.reset({
          monthlyRent:
            leaseDetails.monthlyRent || data.rental?.amount || undefined,
          startDate: leaseDetails.startDate
            ? leaseDetails.startDate.split("T")[0]
            : undefined,
          // 12 meses por defecto si no hay un valor guardado.
          durationInMonths: leaseDetails.durationInMonths || 12,
          propertyUse:
            leaseDetails.propertyUse ||
            data?.property?.PropertyType ||
            undefined,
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
            parking: parkingVal,
            lateFees: lateFeesVal,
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
              leaseDetails.customClauses?.monthlyPercentage || undefined,
            parkingSpaceNumber:
              leaseDetails.customClauses?.parkingSpaceNumber || undefined,
            maintenanceAmount:
              leaseDetails.customClauses?.maintenanceAmount || undefined,
            otherSpecifications:
              leaseDetails.customClauses?.otherSpecifications || undefined,
          },
        });
        // Forzar setValue para que watch detecte el cambio aunque el valor sea igual al defaultValue
        form.setValue("customClauses.lateFees", lateFeesVal, {
          shouldDirty: true,
        });
        form.setValue("customClauses.parking", parkingVal, {
          shouldDirty: true,
        });
      }, 0);
    }
  }, [data?.id]); // Re-ejecutar cuando cambia la transacción

  useEffect(() => {
    form.trigger("securityDeposit.amount");
  }, [monthlyRent, form]);

  useEffect(() => {
    if (isRequired === false) {
      form.setValue("securityDeposit.amount", undefined);
      form.setValue("securityDeposit.additional", undefined);
    }
  }, [isRequired]);

  useEffect(() => {
    if (lateFees === false || lateFees === "false") {
      form.setValue("customClauses.monthlyPercentage", undefined);
    }
  }, [lateFees]);

  useEffect(() => {
    if (parking === false || parking === "false") {
      form.setValue("customClauses.parkingSpaceNumber", undefined);
    }
  }, [parking]);

  // Función para validar el formulario desde afuera
  const triggerValidation = async () => {
    const allFields = [
      "monthlyRent",
      "startDate",
      "durationInMonths",
      "securityDeposit.isRequired",
      "propertyUse",
      "specificUse",
      "customClauses.lateFees",
      "customClauses.parking",
      "customClauses.maintenanceFeeIncluded",
      "customClauses.useOfCommonAreas",
      "customClauses.petsAllowed",
      "customClauses.attachInventory",
      "customClauses.otherSpecifications",
    ];

    // Solo incluir campos condicionales si están visibles
    if (isRequired) {
      allFields.push("securityDeposit.amount");
      allFields.push("securityDeposit.additional");
    }
    if (lateFees !== false && lateFees !== "false") {
      allFields.push("customClauses.monthlyPercentage");
    }
    if (parking !== false && parking !== "false") {
      allFields.push("customClauses.parkingSpaceNumber");
    }
    if (maintenanceFeeIncluded === MaintenanceFeeIncludedType.INCLUDED) {
      allFields.push("customClauses.maintenanceAmount");
    }

    // Marcar campos visibles como touched para mostrar errores
    allFields.forEach((field) => {
      form.setValue(field as any, form.getValues(field as any), {
        shouldTouch: true,
        shouldValidate: true,
      });
    });

    // Validar solo los campos visibles
    const isFormValid = await form.trigger(allFields as any);

    if (!isFormValid) {
      // Obtener el primer campo con error
      const errors = form.formState.errors;

      // Función recursiva para encontrar el primer error en objetos anidados
      const findFirstErrorField = (
        errorObj: any,
        prefix = "",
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
              `[name="${firstErrorField}"]`,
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
            `[name="${validation.firstErrorField}"]`,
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
          rules: moneyRules(),
        },
        {
          type: "date",
          name: "startDate",
          variant: "bordered",
          // Bloquea fechas pasadas en el calendario
          minValue: today(getLocalTimeZone()),
          labeled: {
            label: {
              title: "Fecha de inicio",
            },
            required: false,
          },
          rules: {
            validate: (value: any) => {
              if (!value) return true;
              const [y, m, d] = String(value)
                .split("T")[0]
                .split("-")
                .map(Number);
              if (!y || !m || !d) return true;
              const selected = new Date(y, m - 1, d);
              const todayDate = new Date();
              todayDate.setHours(0, 0, 0, 0);
              return (
                selected >= todayDate ||
                "La fecha de inicio no puede ser anterior a hoy"
              );
            },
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
            description: {
              title: "Duración mínima permitida 12 meses",
            },
          },
          rules: {
            min: {
              value: 12,
              message: "Duración mínima permitida 12 meses",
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
                  validate: {
                    ...moneyRules().validate,
                    maxOneMonth: (value: any) => {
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
              },
              {
                type: "number",
                name: "securityDeposit.additional",
                variant: "bordered",
                labeled: {
                  label: { title: "Depósito adicional" },
                  required: false,
                },
                rules: moneyRules({ required: false }),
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
        lateFees !== false && lateFees !== "false"
          ? {
              type: "text",
              name: "customClauses.monthlyPercentage",
              variant: "bordered",
              labeled: {
                label: { title: "Porcentaje mensual" },
                required: true,
              },
              rules: {
                validate: (value: any) => {
                  if (lateFees === false) return true;
                  if (!value || value === "")
                    return "El porcentaje mensual es requerido cuando hay intereses moratorios";
                  if (!/^[0-9]+(\.[0-9]+)?$/.test(value))
                    return "Ingrese un porcentaje válido (ej: 2.5)";
                  return true;
                },
              },
            }
          : {
              type: "black",
              name: "black1",
            },
        parking !== false && parking !== "false"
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
                validate: (value: any) => {
                  if (parking === false) return true;
                  if (!value || value === "")
                    return "El número de cajón es requerido cuando hay estacionamiento";
                  return true;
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
              rules: moneyRules({ min: 100 }),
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
    data?.property?.PropertyType,
    propertyUse,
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
            key={`transaction-form-${
              data?.property?.PropertyType || "no-property"
            }-${maintenanceFeeIncluded}`}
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
