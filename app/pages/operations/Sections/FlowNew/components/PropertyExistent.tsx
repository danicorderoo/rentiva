import { AtButton, AtIcon } from "~/lib/atomic";
import { CustomModal } from "./DataProperty";
import { useEffect, useState } from "react";
import { Client, SearchClient } from "~/api/client/types";
import { LegalEntity } from "~/api/legalEntity/types";
import { OrForm } from "~/lib/atomic/organisms";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import ShareModal from "./ShareModal";
import {
  inputsCreateClientsTransitionNoRequired,
  inputsCreateClientsTransitionRequired,
  inputsCreateLegalTransitionBasic,
  inputsCreateLegalTransitionNoRequired,
  inputsCreateLegalTransitionRequired,
} from "~/utils/forms/formsCreateClient";
import { useTransactionStore } from "~/store/TransactionStore";
import { OwnerEntityType } from "~/api/transactions/types";
import {
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "~/utils/validation";
import { NATIONALITIES } from "~/utils/constants/mexicoData";
import { splitFirstAndRest } from "~/utils/nameUtils";

interface PropertyExistentProps {
  client: SearchClient;
  prefillClient?: Client | LegalEntity | null;
  setPrefillClient?: () => void;
}

const PropertyExistent = ({
  client,
  prefillClient,
  setPrefillClient,
}: PropertyExistentProps) => {
  const { setBankDetails, setClient, data } = useTransactionStore();
  const [openModalCompleteData, setOpenModalCompleteData] =
    useState<boolean>(false);
  const [openShere, setOpenShere] = useState<boolean>(false);

  const mainForm = useForm<any>({
    mode: "all", // Cambiado de "onChange" a "all" para validar siempre
    reValidateMode: "onChange",
    defaultValues: {
      isCashPayment: false,
      data: {
        nationality: NATIONALITIES[0].value,
      },
    },
  });

  const {
    control,
    formState: { isValid, errors },
    watch,
  } = mainForm;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "coRepresentatives",
  });

  const handleAddCoOwner = () => {
    try {
      append({
        type: "CLIENT",
        name: "",
        email: "",
        phone: "",
      });
    } catch (error) {
      // Handle error silently
    }
  };

  // Función recursiva para encontrar el primer campo con error
  const findFirstErrorField = (errors: any, prefix = ""): string | null => {
    for (const key in errors) {
      const fullPath = prefix ? `${prefix}.${key}` : key;

      if (errors[key]?.message) {
        // Este campo tiene un error directo
        return fullPath;
      } else if (typeof errors[key] === "object" && errors[key] !== null) {
        // Este campo tiene errores anidados
        if (Array.isArray(errors[key])) {
          // Es un array de errores, buscar en cada elemento
          for (let i = 0; i < errors[key].length; i++) {
            if (errors[key][i] && typeof errors[key][i] === "object") {
              const arrayFieldPath = `${fullPath}.${i}`;
              const nestedError = findFirstErrorField(
                errors[key][i],
                arrayFieldPath,
              );
              if (nestedError) return nestedError;
            }
          }
        } else {
          // Es un objeto anidado
          const nestedError = findFirstErrorField(errors[key], fullPath);
          if (nestedError) return nestedError;
        }
      }
    }
    return null;
  };

  // Función recursiva para marcar todos los campos como touched
  const markAllFieldsAsTouched = (obj: any, prefix = "") => {
    for (const key in obj) {
      const fieldPath = prefix ? `${prefix}.${key}` : key;

      if (typeof obj[key] === "object" && obj[key] !== null) {
        if (Array.isArray(obj[key])) {
          // Es un array, procesar cada elemento
          obj[key].forEach((item: any, index: number) => {
            const arrayFieldPath = `${fieldPath}.${index}`;
            markAllFieldsAsTouched(item, arrayFieldPath);
          });
        } else {
          // Es un objeto anidado, continuar recursivamente
          markAllFieldsAsTouched(obj[key], fieldPath);
        }
      } else {
        // Es un campo final, marcarlo como touched usando setValue con shouldTouch
        try {
          const currentValue = mainForm.getValues(fieldPath as any);
          mainForm.setValue(fieldPath as any, currentValue, {
            shouldTouch: true,
            shouldValidate: true,
          });
        } catch (error) {
          // Ignorar errores si el campo no existe
        }
      }
    }
  };

  // Función para limpiar estilos de error de todos los campos
  const clearErrorStyles = () => {
    const allFormElements = document.querySelectorAll(
      "input, select, textarea, button",
    );
    allFormElements.forEach((element) => {
      element.classList.remove(
        "border-red-500",
        "border-2",
        "ring-red-200",
        "ring-2",
      );

      const parent = element.closest(
        '.relative, .form-control, .input-wrapper, div[class*="border"]',
      );
      if (parent) {
        parent.classList.remove("error-field", "border-red-500");
      }
    });
  };

  // Función para agregar estilos de error a campos con errores
  const addErrorStylesToFields = (errors: any, prefix = "") => {
    // Primero limpiar todos los estilos de error
    clearErrorStyles();

    for (const key in errors) {
      const fieldPath = prefix ? `${prefix}.${key}` : key;

      if (errors[key]?.message) {
        // Este campo tiene un error, agregar estilos
        const selectors = [
          `[name="${fieldPath}"]`,
          `#${fieldPath}`,
          `[data-name="${fieldPath}"]`,
          `[data-field="${fieldPath}"]`,
          // Selectores específicos para el campo territorial
          `[name="${fieldPath.replace("territorialUnit", "territorial")}"]`,
          `[name="${fieldPath.split(".").pop()}"]`,
        ];

        for (const selector of selectors) {
          try {
            const element = document.querySelector(selector);
            if (element) {
              // Agregar clases de error
              element.classList.add(
                "border-red-500",
                "border-2",
                "ring-red-200",
                "ring-2",
              );
              element.classList.remove(
                "border-gray-300",
                "border-gray-200",
                "border-gray-400",
              );

              // También agregar al contenedor padre si existe
              const parent = element.closest(
                ".relative, .form-control, .input-wrapper, div[class*='border']",
              );
              if (parent) {
                parent.classList.add("error-field", "border-red-500");
                parent.classList.remove("border-gray-300", "border-gray-200");
              }
              break;
            }
          } catch (e) {
            // Ignorar errores de selectores
          }
        }
      } else if (typeof errors[key] === "object" && errors[key] !== null) {
        // Errores anidados (objetos o arrays)
        if (Array.isArray(errors[key])) {
          // Es un array de errores, procesar cada elemento
          errors[key].forEach((item: any, index: number) => {
            if (item && typeof item === "object") {
              const arrayFieldPath = `${fieldPath}.${index}`;
              addErrorStylesToFields(item, arrayFieldPath);
            }
          });
        } else {
          // Es un objeto anidado
          addErrorStylesToFields(errors[key], fieldPath);
        }
      }
    }
  };

  // Función para validar y hacer focus en el primer campo con error
  const validateAndFocusError = async () => {
    // Forzar validación de todos los campos
    let isFormValid = await mainForm.trigger();

    // Validar específicamente los campos de coRepresentatives si existen
    const formValues = mainForm.getValues();
    if (
      formValues.coRepresentatives &&
      Array.isArray(formValues.coRepresentatives)
    ) {
      for (let i = 0; i < formValues.coRepresentatives.length; i++) {
        const nameValid = await mainForm.trigger(
          `coRepresentatives.${i}.name` as any,
        );
        const surnameValid = await mainForm.trigger(
          `coRepresentatives.${i}.surename` as any,
        );
        const phoneValid = await mainForm.trigger(
          `coRepresentatives.${i}.phone` as any,
        );

        // Si algún campo de representante es inválido, el formulario es inválido
        if (!nameValid || !surnameValid || !phoneValid) {
          isFormValid = false;
        }
      }
    }

    // Marcar todos los campos como touched para que se muestren los errores
    markAllFieldsAsTouched(formValues);

    if (!isFormValid) {
      // Esperar un poco para que se actualicen los errores
      setTimeout(() => {
        const currentErrors = mainForm.formState.errors;

        // Los estilos de error se manejan automáticamente por los componentes

        // Buscar el primer campo con error (incluyendo anidados)
        const firstErrorField = findFirstErrorField(currentErrors);

        if (firstErrorField) {
          try {
            // Hacer focus en el primer campo con error
            mainForm.setFocus(firstErrorField as any);

            // Hacer scroll al campo con error
            setTimeout(() => {
              // Intentar múltiples selectores para encontrar el elemento
              const selectors = [
                `[name="${firstErrorField}"]`,
                `#${firstErrorField}`,
                `[data-name="${firstErrorField}"]`,
                `[data-field="${firstErrorField}"]`,
                // Para campos territoriales que pueden tener selectores especiales
                `[name="${firstErrorField.replace(
                  "territorialUnit",
                  "territorial",
                )}"]`,
                `[name="${firstErrorField.replace("data.address.", "")}"]`,
                // Buscar por el último segmento del path
                `[name="${firstErrorField.split(".").pop()}"]`,
                // Buscar inputs dentro de divs que contengan el nombre del campo
                `div[data-field*="${firstErrorField}"] input`,
                `div[data-field*="${firstErrorField}"] select`,
                `div[data-field*="${firstErrorField}"] button`,
                // Buscar por placeholder o aria-label
                `[placeholder*="territorial"]`,
                `[aria-label*="territorial"]`,
              ];

              let errorElement = null;

              for (const selector of selectors) {
                try {
                  errorElement = document.querySelector(selector);
                  if (errorElement) {
                    break;
                  }
                } catch (e) {
                  // Ignorar errores de selectores inválidos
                }
              }

              if (errorElement) {
                errorElement.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });

                // Intentar hacer focus si es un elemento focuseable
                if (
                  errorElement instanceof HTMLElement &&
                  (errorElement.tagName === "INPUT" ||
                    errorElement.tagName === "SELECT" ||
                    errorElement.tagName === "TEXTAREA" ||
                    errorElement.hasAttribute("tabindex"))
                ) {
                  try {
                    (errorElement as HTMLInputElement).focus();
                  } catch (e) {
                    // Ignorar errores de focus
                  }
                }
              } else {
                // Buscar por texto visible como último recurso
                const allLabels = document.querySelectorAll("label, span, div");
                for (const label of allLabels) {
                  const text = label.textContent || "";
                  if (
                    text.includes("Demarcación") ||
                    text.includes("territorial")
                  ) {
                    const nearbyInputs = label.parentElement?.querySelectorAll(
                      "input, select, button",
                    );
                    if (nearbyInputs && nearbyInputs.length > 0) {
                      nearbyInputs[0].scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                      break;
                    }
                  }
                }
              }
            }, 200);
          } catch (error) {
            // Ignorar errores de focus
          }
        }
      }, 100);
    }

    return isFormValid;
  };

  // Exponer la función de validación al componente padre
  useEffect(() => {
    (window as any).validatePropertyExistentForm = validateAndFocusError;
  }, [errors, mainForm]);

  useEffect(() => {
    if (!prefillClient) return;
    const isCompany = data.owner.ownerType === OwnerEntityType.COMPANY;

    if (isCompany) {
      // Para empresas (LegalEntity)
      mainForm.reset({
        id: (prefillClient as any)?._id ?? (prefillClient as any)?.id ?? "",
        isCashPayment: false,
        data: {
          basicData: {
            name: prefillClient?.name ?? "",
            legalName: prefillClient?.name ?? "",
            email: prefillClient?.email ?? "",
            phone: prefillClient?.phone ?? "",
            localPhone: (prefillClient as any)?.localPhone ?? "",
          },
          address: {
            street: prefillClient?.address?.street ?? "",
            city: prefillClient?.address?.city ?? "",
            number: prefillClient?.address?.number ?? "",
            interior: prefillClient?.address?.interior ?? "",
            zip: prefillClient?.address?.zip ?? "",
            neighbor: prefillClient?.address?.neighbor ?? "",
            province: prefillClient?.address?.province ?? "",
            state: prefillClient?.address?.state ?? "",
            territorialUnit: "",
          },
          bank: {},
        },
      });
    } else {
      // Para personas físicas (Client)
      // El backend guarda el nombre completo en `name` y los apellidos en
      // `surename`; los repartimos por espacios en los campos separados del
      // formulario (primer/segundo nombre, primer/segundo apellido).
      const [firstName, secondName] = splitFirstAndRest(prefillClient?.name);
      const [firstSurname, secondSurname] = splitFirstAndRest(
        (prefillClient as Client).surename,
      );
      mainForm.reset({
        isCashPayment: false,
        data: {
          name: firstName,
          secondName: secondName,
          surename: firstSurname,
          secondLastName: secondSurname,
          email: prefillClient?.email ?? "",
          phone: prefillClient?.phone ?? "",
          localPhone: (prefillClient as any)?.localPhone ?? "",
          address: {
            street: prefillClient?.address?.street ?? "",
            city: prefillClient?.address?.city ?? "",
            number: prefillClient?.address?.number ?? "",
            interior: prefillClient?.address?.interior ?? "",
            zip: prefillClient?.address?.zip ?? "",
            neighbor: prefillClient?.address?.neighbor ?? "",
            province: prefillClient?.address?.province ?? "",
            state: prefillClient?.address?.state ?? "",
            territorialUnit: "",
          },
          bank: {},
        },
      });
    }
  }, [prefillClient, data.owner.ownerType]);

  useEffect(() => {
    if (client && !setPrefillClient) return;

    setPrefillClient?.();
  }, [client, setPrefillClient]);

  const isCashPayment = mainForm.watch("isCashPayment");
  const accountHolder = mainForm.watch("data.bank.accountHolder");
  const bank = mainForm.watch("data.bank.bankName");
  const accountNumber = mainForm.watch("data.bank.accountNumber");
  const clabe = mainForm.watch("data.bank.CLABE");

  // Para empresas, los datos están en data.basicData
  const isCompany = data.owner.ownerType === OwnerEntityType.COMPANY;
  const name = isCompany
    ? mainForm.watch("data.basicData.name")
    : mainForm.watch("data.name");
  const surename = mainForm.watch("data.surename");
  const localPhone = isCompany
    ? mainForm.watch("data.basicData.localPhone")
    : mainForm.watch("data.localPhone");
  const phone = isCompany
    ? mainForm.watch("data.basicData.phone")
    : mainForm.watch("data.phone");
  const nationality = mainForm.watch("data.nationality");
  const email = isCompany
    ? mainForm.watch("data.basicData.email")
    : mainForm.watch("data.email");
  const street = mainForm.watch("data.address.street");
  const number = mainForm.watch("data.address.number");
  const city = mainForm.watch("data.address.city");
  const interior = mainForm.watch("data.address.interior");
  const zip = mainForm.watch("data.address.zip");
  const neighbor = mainForm.watch("data.address.neighbor");
  const province = mainForm.watch("data.address.province");
  const state = mainForm.watch("data.address.state");
  const territorialUnit = mainForm.watch("data.address.territorialUnit");
  const coRepresentatives = mainForm.watch("coRepresentatives");

  // Variables watch para representante principal (solo para empresas)
  const representativeName = isCompany
    ? mainForm.watch("data.representatives.name")
    : "";
  const representativeSurename = isCompany
    ? mainForm.watch("data.representatives.surename")
    : "";
  const representativePhone = isCompany
    ? mainForm.watch("data.representatives.phone")
    : "";
  const representativeRfc = isCompany
    ? mainForm.watch("data.representatives.rfc")
    : "";
  const representativeLocalPhone = isCompany
    ? mainForm.watch("data.representatives.localPhone")
    : "";

  // Variable watch para razón social (solo para empresas)
  const legalName = isCompany ? mainForm.watch("data.basicData.legalName") : "";

  // Al volver a una nacionalidad no extranjera, limpiar los campos exclusivos
  // de extranjeros para no enviar datos de residencia/extranjería de mexicanos.
  useEffect(() => {
    if (!isCompany && nationality !== "FOREIGN") {
      mainForm.setValue("data.nue", "");
      mainForm.setValue("data.cardExpirationDate", "");
      mainForm.setValue("data.residenceType", "");
      mainForm.setValue("data.recidenceNumber", "");
    }
  }, [isCompany, nationality, mainForm]);

  useEffect(() => {
    setBankDetails({
      accountHolder,
      bank,
      accountNumber,
      clabe,
      isCashPayment,
    });
  }, [
    accountHolder,
    bank,
    accountNumber,
    clabe,
    isCashPayment,
    setBankDetails,
  ]);

  useEffect(() => {
    const formValues = mainForm.getValues();

    if (data.owner.ownerType === OwnerEntityType.COMPANY) {
      setClient(formValues);
    } else {
      // Para personas físicas, construir el objeto del cliente
      const clientData = {
        id: client?.id ? client.id : "",
        name: formValues.data.name,
        secondName: formValues.data.secondName,
        surename: formValues.data.surename,
        secondLastName: formValues.data.secondLastName,
        email: formValues.data.email,
        phone: formValues.data.phone,
        localPhone: formValues.data.localPhone,
        nationality: formValues.data.nationality,
        rfc: formValues.data.rfc,
        curp: formValues.data.curp,
        occupation: formValues.data.occupation,
        birthDate: formValues.data.birthDate,
        rent: formValues.data.rent,
        nue: formValues.data.nue,
        cardExpirationDate: formValues.data.cardExpirationDate,
        residenceType: formValues.data.residenceType,
        recidenceNumber: formValues.data.recidenceNumber,
        address: formValues.data.address,
        bank: {
          ...formValues.data.bank,
          isCashPayment: formValues.isCashPayment,
        },
      };

      // Siempre guardar en el store (la validación se hace en useStepValidation)
      setClient(clientData);
    }
  }, [
    isCashPayment,
    accountHolder,
    bank,
    accountNumber,
    clabe,
    street,
    number,
    interior,
    zip,
    neighbor,
    province,
    state,
    territorialUnit,
    city,
    email,
    name,
    surename,
    localPhone,
    phone,
    nationality,
    mainForm,
    client?.id,
    data.owner.ownerType,
    coRepresentatives,
    // Dependencias para representante principal (personas morales)
    representativeName,
    representativeSurename,
    representativePhone,
    representativeRfc,
    representativeLocalPhone,
    legalName,
  ]);

  const inputsFisic = !isCashPayment
    ? inputsCreateClientsTransitionRequired
    : inputsCreateClientsTransitionNoRequired;

  const inputsMoral = inputsCreateLegalTransitionBasic;

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[310px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        <div className="p-4">
          <OrForm
            inputs={
              data.owner.ownerType === OwnerEntityType.COMPANY
                ? inputsMoral
                : inputsFisic
            }
            form={mainForm}
          />

          {data.owner.ownerType === OwnerEntityType.COMPANY && (
            <>
              <FormProvider {...mainForm}>
                <form onSubmit={mainForm.handleSubmit((data) => {})}>
                  {fields.map((field, index) => (
                    <div key={field.id} className="mb-4">
                      <OrForm
                        form={mainForm}
                        inputs={[
                          {
                            type: "label",
                            name: "",
                            info: {
                              title: `Representante ${index + 2}`,
                              color: "neutral1",
                              className:
                                "text-sm font-semibold text-light-neutral1",
                            },
                          },
                          [
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.name`,
                              variant: "bordered",
                              labeled: {
                                label: {
                                  title: "Nombre(s)",
                                  color: "neutral1",
                                },
                                required: true,
                              },
                              rules: {
                                required: VALIDATION_MESSAGES.REQUIRED,
                                minLength: {
                                  value: 2,
                                  message: VALIDATION_MESSAGES.MIN_LENGTH(2),
                                },
                                pattern: {
                                  value: REGEX_PATTERNS.NAME,
                                  message:
                                    "El nombre solo puede contener letras, espacios y acentos",
                                },
                              },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.surename`,
                              variant: "bordered",
                              labeled: {
                                label: {
                                  title: "Apellidos",
                                  color: "neutral1",
                                },
                                required: true,
                              },
                              rules: {
                                required: VALIDATION_MESSAGES.REQUIRED,
                                minLength: {
                                  value: 2,
                                  message: VALIDATION_MESSAGES.MIN_LENGTH(2),
                                },
                                pattern: {
                                  value: REGEX_PATTERNS.NAME,
                                  message:
                                    "El nombre solo puede contener letras, espacios y acentos",
                                },
                              },
                            },
                          ],
                          [
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.rfc`,
                              variant: "bordered",
                              labeled: {
                                label: {
                                  title: "RFC",
                                  color: "neutral1",
                                },
                                required: false,
                              },
                              rules: {
                                validate: {
                                  validRFC: (value: any) =>
                                    !value ||
                                    value.trim() === "" ||
                                    isValidRFC(value) ||
                                    VALIDATION_MESSAGES.INVALID_RFC,
                                },
                              },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.localPhone`,
                              variant: "bordered",
                              labeled: {
                                label: {
                                  title: "Teléfono local",
                                  color: "neutral1",
                                },
                                required: false,
                              },
                              rules: {
                                validate: {
                                  validPhone: (value: any) =>
                                    !value ||
                                    value.trim() === "" ||
                                    isValidPhoneMX(value) ||
                                    VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                              },
                            },
                            {
                              type: "text",
                              name: `coRepresentatives.${index}.phone`,
                              variant: "bordered",
                              labeled: {
                                label: {
                                  title: "Celular",
                                  color: "neutral1",
                                },
                                required: true,
                              },
                              rules: {
                                required: VALIDATION_MESSAGES.REQUIRED,
                                pattern: {
                                  value: REGEX_PATTERNS.PHONE_MX,
                                  message: VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                                validate: {
                                  validPhone: (value: any) =>
                                    isValidPhoneMX(value) ||
                                    VALIDATION_MESSAGES.INVALID_PHONE,
                                },
                              },
                            },
                          ],
                        ]}
                      />

                      <AtButton
                        type="button"
                        size="md"
                        variant="light"
                        onClick={() => remove(index)}
                        className="bg-transparent hover:bg-light-fbRed4 mt-2 rounded-lg text-light-fbRed2 text-sm"
                      >
                        Eliminar representante
                      </AtButton>
                    </div>
                  ))}
                </form>
              </FormProvider>
              <AtButton
                type="submit"
                size="md"
                variant="light"
                className="mb-4 rounded-lg text-light-blue4 text-sm"
                onClick={() =>
                  append({
                    name: "",
                    surename: "",
                    rfc: "",
                    localPhone: "",
                    phone: "",
                  })
                }
              >
                <AtIcon
                  name="material-symbols:add-circle-outline-rounded"
                  size={24}
                  color="blue4"
                  onClick={handleAddCoOwner}
                />
                Agregar representante legal
              </AtButton>
              <OrForm
                inputs={
                  !isCashPayment
                    ? inputsCreateLegalTransitionRequired
                    : inputsCreateLegalTransitionNoRequired
                }
                form={mainForm}
              />
            </>
          )}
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
export default PropertyExistent;
