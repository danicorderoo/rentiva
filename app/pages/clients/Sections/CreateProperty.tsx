import { Button } from "@heroui/button";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Spinner } from "@heroui/spinner";
import {
  GuaranteedPropertyStatus,
  OwnerEntityRefEnum,
  PropertyGuaranteeStatus,
  PropertyRole,
  PropertyRolEnum,
  PropertyTypeEnum as PropertyTypeEnumAPI,
} from "~/api/property/types";
import { PropertyUseType } from "~/api/transactions/types";
import { ButtonBack } from "~/components";
import { useToast } from "~/hooks";
import { useProperty } from "~/hooks/useProperty";
import { OrForm, OrFormProps } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { PropertyTypeEnum } from "~/pages/clients/@types";
import { useDashboardStore } from "~/store/dashboardStore";
import {
  baseFields,
  commonFields,
  inputsCreatePropertyRentWithValidation,
} from "~/utils/forms/formCreateProperty";
import { VALIDATION_MESSAGES } from "~/utils/validation";
import useUploadFile from "~/hooks/useUploadFile";

interface CreatePropertyProps {
  onBack: () => void;
  owner: string;
  typeCreate?: PropertyTypeEnum;
  property?: any;
}

// Tipo unificado para el formulario
type PropertyFormData = {
  data: {
    address: {
      street: string;
      district: string;
      number?: string;
      interiorNumber: string;
      postalCode: string;
      neighborhood?: string;
      state: string;
    };
    surface?: string;
    propertyType?: string;
    bedrooms?: string;
    bathrooms?: string;
    typeGas?: string;
    independentServiceRoom?: boolean;
    availability?: string;
    type?: PropertyTypeEnumAPI;
    // Campos específicos para garantía
    ownerName?: string;
    hasRealFolio?: boolean;
    realFolioNumber?: string;
    status?: string;
    comments?: string;
  };
};

const CreateProperty = ({
  onBack,
  owner,
  typeCreate = PropertyTypeEnum.RENT,
  property,
}: CreatePropertyProps) => {
  const { setBreadcrumbs, breadcrumbs } = useDashboardStore();
  const { upload, loadingUpload } = useUploadFile();
  const { createBasicProperty, createGuaranteedProperty, updateProperty } =
    useProperty();
  const { showToast } = useToast();
  const [createPropertyLoading, setCreatePropertyLoading] = useState(false);
  const [createPropertyEdit, setCreatePropertyEdit] = useState(false);

  const handleFileSelect = async (key: string, file: File): Promise<string> => {
    const results = await upload({ [key]: [file] });
    return results?.[0]?.url ?? "";
  };

  const form = useForm<any>({
    reValidateMode: "onChange",
    defaultValues: {
      data: {
        type: PropertyUseType.HOUSE,
        hasRealFolio: true,
        independentServiceRoom: true,
        status: PropertyGuaranteeStatus.FREE_OF_LIEN,
      },
    },
  });

  useEffect(() => {
    if (property) {
      form.reset({
        data: {
          address: {
            street: property?.street ?? "",
            district: property?.district ?? "DF",
            number: property?.number ?? "",
            interiorNumber: property?.interiorNumber ?? "",
            postalCode: property?.postalCode ?? "",
            neighborhood: property?.neighborhood ?? "",
            state: property?.state ?? "",
          },
          surface: property?.area ?? "",
          propertyType: property?.propertyType ?? "",
          bedrooms: property?.rooms ?? "",
          bathrooms: property?.bathrooms ?? "",
          typeGas: property?.gasType ?? "",
          independentServiceRoom: property?.independentServiceRoom ?? false,
          availability: property?.availability ?? "",
          type: property?.type ?? "",
          // Campos específicos para garantía
          ownerName: property?.ownerName ?? "",
          hasRealFolio: property?.hasRealFolio ?? false,
          realFolioNumber: property?.realFolioNumber ?? "",
          status: property?.status ?? "",
          comments: property?.comments ?? "",
        },
      });
    }
  }, [property]);

  const handleCreateProperty = async () => {
    try {
      const formValues = form.getValues();
      const touchAllFields = (propertyType: PropertyTypeEnum) => {
        const allFields = [
          "data.type",
          "data.address.street",
          "data.address.externalNumber",
          "data.address.interiorNumber",
          "data.address.postalCode",
          "data.address.state",
          "data.address.territorialUnit",
          "data.address.neighbor",
          "data.area",
          "data.rooms",
          "data.bathrooms",
          "data.address.neighbor",
        ];

        if (propertyType === PropertyTypeEnum.GUARANTEE) {
          allFields.push(
            "data.ownerName",
            "data.hasRealFolio",
            "data.realFolioNumber",
            "data.status",
            "data.comments",
          );
        }

        // Marcar todos los campos como tocados usando setValue
        allFields.forEach((fieldPath) => {
          const currentValue = fieldPath
            .split(".")
            .reduce((obj, key) => obj?.[key], formValues);
          // Re-establecer el valor para marcar como tocado
          form.setValue(fieldPath, currentValue || "", { shouldTouch: true });
        });
      };

      // Tocar todos los campos primero
      touchAllFields(typeCreate);

      // Trigger validación para mostrar errores inmediatamente
      await form.trigger();

      // Funciones auxiliares para manejo de errores
      const findFirstErrorField = (errors: any, prefix = ""): string | null => {
        for (const key in errors) {
          const fullKey = prefix ? `${prefix}.${key}` : key;
          if (
            errors[key] &&
            typeof errors[key] === "object" &&
            !errors[key].message
          ) {
            const nested = findFirstErrorField(errors[key], fullKey);
            if (nested) return nested;
          } else if (errors[key]?.message) {
            return fullKey;
          }
        }
        return null;
      };

      const scrollToErrorField = (fieldPath: string) => {
        const errorElement =
          document.querySelector(`[name="${fieldPath}"]`) ||
          document.querySelector(`input[name="${fieldPath}"]`) ||
          document.querySelector(`select[name="${fieldPath}"]`) ||
          document.querySelector(`textarea[name="${fieldPath}"]`);

        if (errorElement) {
          errorElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          if (errorElement instanceof HTMLElement) {
            errorElement.focus();
          }
        }
      };

      // Validación manual de campos críticos según el tipo de propiedad
      const getRequiredFields = (propertyType: PropertyTypeEnum) => {
        const baseFields = [
          { path: "data.type", name: "Tipo de propiedad" },
          { path: "data.address.street", name: "Calle" },
          { path: "data.address.externalNumber", name: "Número exterior" },
          { path: "data.address.interiorNumber", name: "Número interior" },
          { path: "data.address.postalCode", name: "Código postal" },
          { path: "data.address.state", name: "Estado" },
          {
            path: "data.address.territorialUnit",
            name: "Demarcación territorial",
          },
        ];

        if (propertyType === PropertyTypeEnum.RENT) {
          // Campos adicionales para renta
          return [
            ...baseFields,
            {
              path: "data.independentServiceRoom",
              name: "Cuarto de servicio independiente",
            },
          ];
        } else {
          // Campos adicionales para garantía
          return [
            ...baseFields,
            { path: "data.ownerName", name: "Nombre del propietario" },
            {
              path: "data.independentServiceRoom",
              name: "Cuarto de servicio independiente",
            },
            { path: "data.hasRealFolio", name: "¿Tiene folio real?" },
          ];
        }
      };

      const requiredFields = getRequiredFields(typeCreate);

      const missingFields = [];
      for (const field of requiredFields) {
        const value = field.path
          .split(".")
          .reduce((obj, key) => obj?.[key], formValues);
        if (!value || (typeof value === "string" && value.trim() === "")) {
          missingFields.push(field.name);
        }
      }

      if (missingFields.length > 0) {
        showToast({
          type: "warning",
          title: "Datos incompletos o inválidos",
          description:
            "Por favor, complete correctamente todos los campos requeridos de la propiedad",
        });
        // Marcar campos faltantes con errores específicos
        for (const field of requiredFields) {
          const value = field.path
            .split(".")
            .reduce((obj, key) => obj?.[key], formValues);

          if (!value || (typeof value === "string" && value.trim() === "")) {
            form.setError(field.path, {
              type: "required",
              message: `${field.name} es requerido`,
            });
          }
        }

        // Validaciones específicas adicionales
        const postalCode = formValues?.data?.address?.postalCode;
        if (postalCode && !/^\d{5}$/.test(postalCode)) {
          form.setError("data.address.postalCode", {
            type: "pattern",
            message: "El código postal debe tener 5 dígitos",
          });
        }

        // Validar números si están presentes
        const rooms = formValues?.data?.rooms;
        if (rooms && (isNaN(Number(rooms)) || Number(rooms) < 0)) {
          form.setError("data.rooms", {
            type: "pattern",
            message: "Debe ser un número válido",
          });
        }

        const bathrooms = formValues?.data?.bathrooms;
        if (bathrooms && (isNaN(Number(bathrooms)) || Number(bathrooms) < 0)) {
          form.setError("data.bathrooms", {
            type: "pattern",
            message: "Debe ser un número válido",
          });
        }

        // Trigger validation final para asegurar que se muestren todos los errores
        await form.trigger();

        // Hacer scroll al primer campo con error
        const firstErrorField = findFirstErrorField(form.formState.errors);
        if (firstErrorField) {
          scrollToErrorField(firstErrorField);
        }

        return;
      }

      const isValid = await form.trigger();

      if (!isValid) {
        // Obtener los errores del formulario
        const errors = form.formState.errors;

        const findFirstErrorField = (obj: any, prefix = ""): string | null => {
          for (const key in obj) {
            const fullKey = prefix ? `${prefix}.${key}` : key;
            if (obj[key] && typeof obj[key] === "object" && !obj[key].message) {
              const nested = findFirstErrorField(obj[key], fullKey);
              if (nested) return nested;
            } else if (obj[key]?.message) {
              return fullKey;
            }
          }
          return null;
        };

        const firstErrorField = findFirstErrorField(errors);

        if (firstErrorField) {
          // Intentar hacer scroll al campo con error
          const errorElement =
            document.querySelector(`[name="${firstErrorField}"]`) ||
            document.querySelector(`input[name="${firstErrorField}"]`) ||
            document.querySelector(`select[name="${firstErrorField}"]`) ||
            document.querySelector(`textarea[name="${firstErrorField}"]`);

          if (errorElement) {
            errorElement.scrollIntoView({
              behavior: "smooth",
              block: "center",
            });
            // Enfocar el elemento si es posible
            if (errorElement instanceof HTMLElement) {
              errorElement.focus();
            }
          }
        }

        return; // No continuar si hay errores
      }

      setCreatePropertyLoading(true);
      const propertyData = form.getValues();

      if (typeCreate === PropertyTypeEnum.RENT) {
        // Crear propiedad básica para renta
        const response = await createBasicProperty[0]({
          variables: {
            data: {
              basicProperty: {
                owner: owner,
                ownerType: OwnerEntityRefEnum.User,
                type: propertyData?.data?.type || PropertyTypeEnumAPI.HOUSE,
                address: {
                  street: propertyData?.data?.address?.street || "",
                  district: propertyData?.data?.address?.district || "DF",
                  interiorNumber:
                    propertyData?.data?.address?.interiorNumber || "",
                  externalNumber: propertyData?.data?.address?.number || "",
                  postalCode: propertyData?.data?.address?.postalCode || "",
                  neighborhood: propertyData?.data?.address?.neighborhood || "",
                  state: propertyData?.data?.address?.state || "",
                },
                area: propertyData?.data?.surface || "",
                rooms: Number(propertyData?.data?.rooms) || 0,
                bathrooms: Number(propertyData?.data?.bathrooms) || 0,
                gasType: propertyData?.data?.gasType || "",
                independentServiceRoom:
                  propertyData?.data?.independentServiceRoom || false,
                serviceProofFile: propertyData?.data?.serviceProofFile || "",
              },
            },
          },
        });
      } else if (typeCreate === PropertyTypeEnum.GUARANTEE) {
        // Crear propiedad garantizada
        const response = await createGuaranteedProperty[0]({
          variables: {
            data: {
              rol: PropertyRolEnum.GUARANTEED,
              guarantorId: owner,
              type: propertyData?.data?.type || PropertyTypeEnumAPI.HOUSE,
              street: propertyData?.data?.address?.street || "",
              interiorNumber: propertyData?.data?.address?.interiorNumber || "",
              externalNumber: propertyData?.data?.address?.number || "",
              postalCode: propertyData?.data?.address?.postalCode || "",
              neighborhood: propertyData?.data?.address?.neighborhood || "",
              district: propertyData?.data?.address?.district || "DF",
              state: propertyData?.data?.address?.state || "",
              area: propertyData?.data?.surface || "",
              rooms: Number(propertyData?.data?.bedrooms) || 0,
              bathrooms: Number(propertyData?.data?.bathrooms) || 0,
              gasType: propertyData?.data?.typeGas || "",
              independentServiceRoom:
                propertyData?.data?.independentServiceRoom || false,

              owner: owner,
              status: GuaranteedPropertyStatus.FREE_OF_LIEN,
              hasRealFolio: propertyData?.data?.hasRealFolio || false,
              realFolioNumber: propertyData?.data?.realFolioNumber || "",
              ownerName: propertyData?.data?.ownerName || "",
              comments: propertyData?.data?.comments || "",
              serviceProofFile: propertyData?.data?.serviceProofFile || "",
              propertyDeedFile: propertyData?.data?.propertyDeedFile || "",
              propertyTaxFile: propertyData?.data?.propertyTaxFile || "",
              marriageCertificateFile:
                propertyData?.data?.marriageCertificateFile || "",
            },
          },
        });
      }
      showToast({
        title: "¡Propiedad creada!",
        description: "La propiedad se ha creado exitosamente.",
        type: "success",
      });
      onBack();
    } catch (error) {
      showToast({
        title: "Error al crear propiedad",
        description:
          "Ocurrió un error al crear la propiedad. Por favor intente nuevamente.",
        type: "danger",
      });
    } finally {
      setCreatePropertyLoading(false);
    }
  };

  const handleUpdateProperty = async () => {
    try {
      setCreatePropertyLoading(true);
      const propertyData = form.getValues();

      await updateProperty[0]({
        variables: {
          data: {
            propertyId: property?.id || property?._id || "",
            address: {
              street: propertyData?.data?.address?.street || "",
              territorialDivision:
                propertyData?.data?.address?.district || "DF",
              interior: propertyData?.data?.address?.interiorNumber || "",
              number: propertyData?.data?.address?.number || "",
              zip: propertyData?.data?.address?.postalCode || "",
              neighbor: propertyData?.data?.address?.neighborhood || "",
              state: propertyData?.data?.address?.state || "",
            },
            area: propertyData?.data?.surface || "",
            ...(propertyData?.data?.serviceProofFile && {
              proofProperty: propertyData.data.serviceProofFile,
            }),
            ...(propertyData?.data?.propertyDeedFile && {
              propertyDeed: propertyData.data.propertyDeedFile,
            }),
            ...(propertyData?.data?.proofAddress && {
              proofAddress: propertyData.data.proofAddress,
            }),
            ...(propertyData?.data?.ownerDeed && {
              ownerDeed: propertyData.data.ownerDeed,
            }),
            ...(propertyData?.data?.direccionEscritura && {
              direccionEscritura: propertyData.data.direccionEscritura,
            }),
            ...(propertyData?.data?.cancelacionHipoteca && {
              cancelacionHipoteca: propertyData.data.cancelacionHipoteca,
            }),
          },
        },
      });

      showToast({
        title: "¡Propiedad actualizada!",
        description: "La propiedad se ha actualizado exitosamente.",
        type: "success",
      });

      onBack();
    } catch (error) {
      showToast({
        title: "Error al actualizar propiedad",
        description:
          "Ocurrió un error al actualizar la propiedad. Por favor intente nuevamente.",
        type: "danger",
      });
    } finally {
      setCreatePropertyLoading(false);
    }
  };

  useEffect(() => {
    if (property) {
      setBreadcrumbs([
        ...breadcrumbs,
        { label: "Propiedad" },
        { label: property.street, isCurrent: true },
      ]);
    } else {
      setBreadcrumbs([
        ...breadcrumbs,
        { label: "Propiedad" },
        { label: "Nueva propiedad", isCurrent: true },
      ]);
    }
  }, [setBreadcrumbs]);

  const hasFolio = form.watch("data.hasRealFolio");

  // Función para generar formularios dinámicos según el tipo
  const getFormInputs = (
    propertyType: PropertyTypeEnum,
  ): OrFormProps["inputs"] => {
    if (propertyType === PropertyTypeEnum.RENT) {
      // Campos específicos para renta
      const rentFields: OrFormProps["inputs"] = [
        [
          {
            type: "number",
            numberType: "int",
            name: "data.rooms",
            radius: "md",
            variant: "bordered",
            labelPlacement: "outside",
            color: "neutral6",
            labeled: {
              label: {
                title: "N° de habitaciones",
              },
              required: true,
            },
            rules: {
              required: VALIDATION_MESSAGES.REQUIRED,
              min: {
                value: 1,
                message: "Debe tener al menos 1 habitación",
              },
            },
          },
        ],
      ];

      return [...baseFields, ...commonFields, ...rentFields];
    } else {
      // Campos específicos para garantía
      const guaranteeFields: OrFormProps["inputs"] = [
        {
          type: "label",
          name: "",
          info: {
            title: "Folio real electrónico (RPP)",
            className: "text-base font-bold text-light-neutral1",
          },
        },
        {
          type: "radio",
          name: "data.hasRealFolio",
          labeled: {
            label: {
              title: "¿Tiene folio real?",
            },
            required: true,
          },
          options: [
            { value: "true", label: "Sí" },
            { value: "false", label: "No" },
          ],
        },
        [
          ...(hasFolio
            ? ([
                {
                  type: "text",
                  name: "data.ownerName",
                  placeholder: "Nombre completo del propietario",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Nombre del propietario",
                    },
                    required: true,
                  },
                  rules: {
                    required: VALIDATION_MESSAGES.REQUIRED,
                    minLength: {
                      value: 3,
                      message: VALIDATION_MESSAGES.MIN_LENGTH(3),
                    },
                  },
                },
                {
                  type: "number",
                  name: "data.realFolioNumber",
                  placeholder: "Número de folio real",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Número de folio real",
                    },
                    required: true,
                  },
                  rules: {
                    required: VALIDATION_MESSAGES.REQUIRED,
                    minLength: {
                      value: 6,
                      message: VALIDATION_MESSAGES.MIN_LENGTH(6),
                    },
                  },
                },
              ] as any)
            : []),
        ],
        {
          type: "textarea",
          name: "data.comments",
          placeholder: "Comentarios adicionales",
          variant: "bordered",
          labeled: {
            label: {
              title: "Comentarios o aclaraciones",
            },
            required: false,
          },
        },
      ];

      return [...baseFields, ...commonFields, ...guaranteeFields];
    }
  };

  const propertyFormInputsGuarantee: OrFormProps["inputs"] = useMemo(
    () => getFormInputs(typeCreate),
    [hasFolio],
  );

  return (
    <>
      <div className="flex justify-start gap-2 w-full">
        <ButtonBack onClick={onBack} />
      </div>
      <div>
        <div className="flex flex-col justify-end gap-4 overflow-visible scroll-m-4">
          {property && (
            <div className="flex justify-end items-end">
              <Button
                size="lg"
                className="flex justify-center items-center gap-2 bg-light-blue4 rounded-lg text-light-neutral9 text-sm"
                onPress={() => {
                  if (createPropertyEdit) {
                    handleUpdateProperty();
                  } else {
                    setCreatePropertyEdit(!createPropertyEdit);
                  }
                }}
                type="submit"
              >
                {createPropertyLoading && <Spinner color="current" size="sm" />}
                {!createPropertyEdit ? "Editar propiedad" : "Guardar datos"}
              </Button>
            </div>
          )}
          <div className="bg-light-neutral9 p-4 rounded-lg">
            <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[64vh] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
              <div className={"w-full  p-5"}>
                <div className="flex flex-col gap-2 mb-4">
                  <AtTypographic level="h1" color="neutral1">
                    Datos del inmueble{" "}
                    {typeCreate === PropertyTypeEnum.RENT
                      ? "arrendado"
                      : "en garantía"}
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral4">
                    Datos del domicilio que será{" "}
                    {typeCreate === PropertyTypeEnum.RENT
                      ? "rentado"
                      : "garantizado"}
                  </AtTypographic>
                </div>
                <OrForm
                  onFileSelect={handleFileSelect}
                  readOnly={property && !createPropertyEdit}
                  form={form}
                  inputs={
                    typeCreate === PropertyTypeEnum.RENT
                      ? inputsCreatePropertyRentWithValidation
                      : propertyFormInputsGuarantee
                  }
                />
              </div>
            </div>
          </div>

          {!property && (
            <div className="flex justify-end items-end gap-2">
              <Button
                size="lg"
                className="flex justify-center items-center gap-2 bg-light-blue4 rounded-lg text-light-neutral9 text-sm"
                onPress={() => {
                  handleCreateProperty();
                }}
                type="submit"
              >
                {createPropertyLoading && <Spinner color="current" size="sm" />}
                Crear propiedad
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CreateProperty;
