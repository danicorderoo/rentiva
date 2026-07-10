import { Skeleton } from "@heroui/skeleton";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  ClientRole,
  ClientRoleType,
  CreateClientVariables,
} from "~/api/client/types";
import {
  CreateLegalEntityVariables,
  ClientRole as LegalEntityClientRole,
  RepresentativeInput,
} from "~/api/legalEntity/types";
import { Property } from "~/api/property/types";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import {
  ButtonBack,
  CardProperties,
  RequestDataModal,
  TabsFilter,
} from "~/components";
import { generateClientPDF } from "~/utils/pdf/generateClientPDF";

import { useLegalEntity, useToast, useClient, useUploadFile } from "~/hooks";

import { Color } from "~/lib/@types";
import {
  AtButton,
  AtIcon,
  MlTable,
  MlSearchBar,
  AtChip,
  AtTypographic,
} from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";

import { PersonFilterEnum, PropertyTypeEnum } from "~/pages/clients/@types";
import CreateProperty from "~/pages/clients/Sections/CreateProperty";
import useClientsForms from "~/pages/clients/useClientsForms";
import useClientsPage from "~/pages/clients/useClientsPage";
import { useDashboardStore } from "~/store/dashboardStore";
import { MARITAL_STATUS, tagConfigMap } from "~/utils";
import { NATIONALITIES } from "~/utils/constants/mexicoData";
import { inputsCreateClients } from "~/utils/forms/formsCreateClient";
import {
  inputsCreateLegal1,
  inputsCreateLegal2,
} from "~/utils/forms/formsCreateLegal";
import {
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "~/utils/validation";
import { simpleTabs2, simpleTabs3 } from "../utils";
import { NewClientModal } from "./AddRolModal";
import { FieldArrayInput } from "~/lib/atomic/organisms/OrForm";

interface NewClientProps {
  tags: ClientRoleType[] | string[];
  onBack: () => void;
  refetch: () => void;
  client?: Record<string, any> | null;
  setIsCreate: (value: boolean) => void;
  setTypeCreate?: (value: PropertyTypeEnum) => void;
  setIsOpen?: (value: boolean) => void;
  id?: string;
  handleRefresh?: () => void;
}

const NewClient = ({
  handleRefresh,
  tags,
  onBack,
  refetch,
  client = null,
  setIsCreate,
  setTypeCreate,
  setIsOpen,
  id,
}: NewClientProps) => {
  const [tagsClient, setTagsClient] = useState<string[]>(tags);
  const [mode, setMode] = useState<"edit" | "view">("view");
  const [isRequestDataOpen, setIsRequestDataOpen] = useState(false);
  const [modeList, setModeList] = useState<"table" | "cards">("cards");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [filter, setFilter] = useState<any>(null);
  const [create, setCreate] = useState<boolean>(false);
  const { setBreadcrumbs } = useDashboardStore();
  const { createClient, updateClient } = useClient();
  const { createLegalEntity, updateLegalEntity } = useLegalEntity();
  const { setIsSingle, allProperties, setClientId, loadingProperties } =
    useClientsPage();
  const { setTypeForm } = useClientsForms();
  const { upload, getUploadedUrls, handleFileSelect } = useUploadFile();
  const { showToast } = useToast();

  const typeForm = tags[0];

  const inputsForForm =
    typeForm === "persona-moral" ? inputsCreateLegal1 : inputsCreateClients;

  const form = useForm<CreateClientVariables | CreateLegalEntityVariables>({
    mode: "all",
    defaultValues: {
      data: {
        coRepresentatives: [],
      },
    } as any,
  });

  // Configuración del FieldArray para co-representantes
  const coRepresentativesFieldArray: FieldArrayInput<any> = {
    type: "fieldArray",
    name: "data.coRepresentatives",
    fieldTemplate: [
      [
        {
          type: "text",
          name: "name",
          variant: "bordered",
          placeholder: "Nombre del representante legal",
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
          name: "surename",
          variant: "bordered",
          placeholder: "Apellidos del representante legal",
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
          name: "rfc",
          variant: "bordered",
          placeholder: "Ingresa el RFC del representante",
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
          name: "localPhone",
          variant: "bordered",
          placeholder: "Ingresa el teléfono local",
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
          name: "cellPhone",
          variant: "bordered",
          placeholder: "Ingresa el celular",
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
                isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
            },
          },
        },
      ],
    ],
    itemTitle: (item: any, index: number) => `Representante ${index + 2}`,
    itemClassName: "mb-4  rounded-lg",
    className: "my-4",
    addButton: {
      text: "Agregar representante legal",
      position: "bottom",
      variant: "solid",
      color: "blue4",
      className: "mb-2",
    },
    removeButton: {
      text: "Eliminar representante",
      variant: "light",
      className: "mt-2",
    },
    defaultValues: {
      name: "",
      surename: "",
      rfc: "",
      localPhone: "",
      cellPhone: "",
    },
  };

  useEffect(() => {
    id && setClientId(id);
  }, [id]);

  useEffect(() => {
    setTagsClient(tags);
  }, [tags]);

  useEffect(() => {
    if (typeForm) {
      setTypeForm(typeForm);
    }
  }, [typeForm, setTypeForm]);

  useEffect(() => {
    // Si tenemos un ID pero no hay cliente aún, significa que se están cargando los datos
    // En este caso, no cambiar el modo hasta que tengamos los datos
    if (id && !client) {
      // Mantener el modo actual (probablemente "view") mientras se cargan los datos
      return;
    }

    // Si no hay ID, entonces estamos creando un nuevo cliente
    if (!id && !client) {
      setMode("edit");
      return;
    }

    // Si tenemos cliente, mostrar en modo view y resetear los datos del formulario
    if (client) {
      setMode("view");
      const resetData =
        typeForm === "persona-moral"
          ? {
              data: {
                id: client.id,
                name: client.name || "",
                email: client.email || "",
                phone: client.phone || "",
                address: {
                  street: client?.address?.street || "",
                  number: client?.address?.number || "",
                  interior: client?.address?.interior || "",
                  neighbor: client?.address?.neighbor || "",
                  zip: client?.address?.zip || "",
                  territorialUnit:
                    client?.address?.territorialUnit ||
                    client?.address?.province ||
                    "",
                  city: client?.address?.city || "",
                  state: client?.address?.state || "",
                  country: client?.address?.country || "",
                },
                note: client.note || "",
                role: client.role || [],
                rfc: client.rfc || "",
                businessActivity: client.businessActivity || "",
                legalName: client.legalName || "",
                webPage: client.webPage || "",
                powerOfAttorney: client.powerOfAttorney || "",
                articlesOfIncorporation: client.articlesOfIncorporation || "",
                taxStatusCertificate: client.taxStatusCertificate || "",
                localPhone: client.localPhone || "",
                // Agregar campos de representantes si existen
                representatives: client.representatives?.[0] || {
                  name: "",
                  surename: "",
                  rfc: "",
                  localPhone: "",
                  phone: "",
                },
                coRepresentatives: client.representatives?.slice(1) || [],
                // Agregar contacto primario si existe
                contact: client.primaryContact || {
                  name: "",
                  email: "",
                  phone: "",
                },
              },
            }
          : {
              data: {
                id: client.id,
                name: client.name || "",
                surename: client.surename || "",
                email: client.email || "",
                phone: client.phone || "",
                age: client.age || "",
                nationality:
                  client.nationality ||
                  client.nacionality ||
                  NATIONALITIES[0].value,
                birthday: client.birthday
                  ? new Date(client.birthday).toISOString().split("T")[0]
                  : "",
                address: {
                  street: client?.address?.street || "",
                  number: client?.address?.number || "",
                  interior: client?.address?.interior || "",
                  neighbor: client?.address?.neighbor || "",
                  zip: client?.address?.zip || "",
                  territorialUnit:
                    client?.address?.territorialUnit ||
                    client?.address?.province ||
                    "",
                  city: client?.address?.city || "",
                  state: client?.address?.state || "",
                  country: client?.address?.country || "",
                },
                maritalStatus: client?.maritalStatus || MARITAL_STATUS[0].value,
                readerCredential: client.readerCredential || "",
                proofAddress: client.proofAddress || "",
                note: client.note || "",
                role: client.role || [],
                localPhone: client.localPhone || "",
                // Agregar campos bancarios si existen
                bank: client.bank || {
                  accountHolder: "",
                  bankName: "",
                  accountNumber: "",
                  CLABE: "",
                },
                // Agregar documentos adicionales
                incorporationDeed: client.incorporationDeed || "",
                notarizedPowerOfAttorney: client.notarizedPowerOfAttorney || "",
                taxStatusCertificate: client.taxStatusCertificate || "",
              },
            };

      form.reset(resetData);
    }
  }, [client, typeForm, form, mode, id]);

  const { clientTypeLabel, clientName } = useMemo(() => {
    const clientTypeLabel =
      typeForm === "persona-moral" ? "Persona moral" : "Persona física";

    const clientName = client
      ? `${client?.name || ""} ${client?.surename || ""}`.trim()
      : "Nuevo cliente";

    return { clientTypeLabel, clientName };
  }, [typeForm, client]);

  useEffect(() => {
    setBreadcrumbs([
      { label: "Clientes", href: "/clients" },
      { label: clientTypeLabel, href: "" },
      { label: clientName, href: "", isCurrent: true },
    ]);
  }, [setBreadcrumbs, clientTypeLabel, clientName]);

  const toggleEditMode = () => {
    setMode((prev) => (prev === "view" ? "edit" : "view"));
  };

  const handleCreate = async (values: any, coRepresentatives: any[] = []) => {
    try {
      if (typeForm === "persona-moral") {
        const roles = tags.slice(1);

        const uploadResults = await upload();
        const uploadedFiles = getUploadedUrls(uploadResults);

        await createLegalEntity[0]({
          variables: {
            data: {
              name: values.name,
              email: values.email,
              phone: values.phone,
              primaryContact: {
                name: values?.contact.name || "",
                email: values?.contact.email || "",
                phone: values?.contact.phone || "",
              },
              representatives: [
                values.representatives,
                ...(coRepresentatives || []),
              ] as RepresentativeInput[] as any,
              localPhone: values.localPhone || "",
              address: {
                street: values.address?.street || "",
                number: values.address?.number || "",
                interior: values.address?.interior || "",
                neighbor: values.address?.neighbor || "",
                zip: values.address?.zip || "",
                province: values.address?.province || "",
                city: values.address?.city || "",
                state: values.address?.state || "",
                country: values.address?.country || "",
              },
              note: values.note,
              rfc: values.rfc,
              businessActivity: values.businessActivity,
              legalName: values.legalName || "",
              webPage: values.webPage,
              powerOfAttorney:
                uploadedFiles?.powerOfAttorney?.[0] ||
                values.powerOfAttorney ||
                "",
              articlesOfIncorporation:
                uploadedFiles?.articlesOfIncorporation?.[0] ||
                values.articlesOfIncorporation ||
                "",
              taxStatusCertificate:
                uploadedFiles?.taxStatusCertificate?.[0] ||
                values.taxStatusCertificate ||
                "",
              role: roles as LegalEntityClientRole[],
            },
          },
        });
      } else {
        const birthday = values.birthday;
        const formattedBirthday = birthday
          ? new Date(birthday).toISOString().split("T")[0]
          : "";

        const roles: ClientRoleType[] = tags.slice(1) as ClientRoleType[];

        const uploadResults = await upload();
        const uploadedFiles = getUploadedUrls(uploadResults);

        await createClient[0]({
          variables: {
            data: {
              name: values.name,
              surename: values.surename,
              email: values.email,
              phone: values.phone,
              localPhone: values.localPhone,
              readerCredential:
                uploadedFiles?.readerCredential?.[0] ||
                values.readerCredential ||
                "",
              address: {
                street: values.address.street || "",
                number: values.address.number || "",
                interior: values.address.interior || "",
                neighbor: values.address.neighbor || "",
                zip: values.address.zip || "",
                province: values.address.province || "",
                city: values.address.city || "",
                state: values.address.state || "",
                country: values.address.country || "",
              },
              proofAddress:
                uploadedFiles?.proofAddress?.[0] || values.proofAddress || "",
              nationality: values.nacionality || NATIONALITIES[0].value,
              note: values.note,
              bank: values.bank,
              birthday: formattedBirthday,
              role: roles ?? [],
              maritalStatus: values.maritalStatus || MARITAL_STATUS[0].value,
              incorporationDeed:
                uploadedFiles?.incorporationDeed?.[0] ||
                values.incorporationDeed ||
                "",
              notarizedPowerOfAttorney:
                uploadedFiles?.notarizedPowerOfAttorney?.[0] ||
                values.notarizedPowerOfAttorney ||
                "",
              taxStatusCertificate:
                uploadedFiles?.taxStatusCertificate?.[0] ||
                values.taxStatusCertificate ||
                "",
            },
          },
        });
      }

      handleRefresh?.();
      onBack();
      setIsSingle(false);

      // Mostrar toast de éxito
      showToast({
        type: "success",
        title: "Cliente creado",
        description:
          typeForm === "persona-moral"
            ? "La empresa se ha creado exitosamente"
            : "El cliente se ha creado exitosamente",
      });
    } catch (error: any) {
      // Extraer el mensaje de error
      const errorMessage =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Ocurrió un error al crear el cliente";

      showToast({
        type: "danger",
        title: "Error al crear cliente",
        description: errorMessage,
        timeout: 5000,
      });
    }
  };

  const handleUpdate = async (values: any, coRepresentatives: any[] = []) => {
    try {
      if (typeForm === "persona-moral") {
        await updateLegalEntity[0]({
          variables: {
            data: {
              id: client?._id,
              name: values.name,
              email: values.email,
              phone: values.phone,
              address: {
                city: values.address.city || "",
                country: values.address.country || "",
                interior: values.address.interior || "",
                neighbor: values.address.neighbor || "",
                number: values.address.number || "",
                province: values.address.province || "",
                state: values.address.state || "",
                street: values.address.street || "",
                zip: values.address.zip || "",
              },
              note: values.note,
              articlesOfIncorporation: values.articleOfIncorporation,
              powerOfAttorney: values.powerOfAttorney,
              businessActivity: values.businessActivity,
              webPage: values.webPage,
              taxStatusCertificate: values.taxStatusCertificate,
              rfc: values.rfc,

              localPhone: values.localPhone,
              role: values.role as any as LegalEntityClientRole[],
              primaryContact: values.contact,
              representative: values.representative,
            },
          },
        });
      } else {
        const birthday = values.birthday;
        const formattedBirthday = birthday
          ? new Date(birthday).toISOString().split("T")[0]
          : "";

        await updateClient[0]({
          variables: {
            data: {
              id: values.id,
              name: values.name,
              surename: values.surename,
              email: values.email,
              phone: values.phone,
              localPhone: values.localPhone,
              address: {
                street: values.address?.street || "",
                number: values.address?.number || "",
                interior: values.address?.interior || "",
                neighbor: values.address?.neighbor || "",
                zip: values.address?.zip || "",
                province: values.address?.province || "",
                city: values.address?.city || "",
                state: values.address?.state || "",
                country: values.address?.country || "",
              },
              note: values.note,
              birthday: formattedBirthday || client?.birthday,
              role: values.role as ClientRole[],
              maritalStatus: values.maritalStatus,
              nationality: values.nacionality,
              bank: values.bank,
              age: Number(values.age),
              readerCredential: values.readerCredential,
              proofAddress: values.proofAddress,
              incorporationDeed: values.incorporationDeed,
              notarizedPowerOfAttorney: values.notarizedPowerOfAttorney,
              taxStatusCertificate: values.taxStatusCertificate,
            },
          },
        });
      }
      handleRefresh?.();
      toggleEditMode();
      setIsSingle(false);

      // Mostrar toast de éxito
      showToast({
        type: "success",
        title: "Cliente actualizado",
        description:
          typeForm === "persona-moral"
            ? "La empresa se ha actualizado exitosamente"
            : "El cliente se ha actualizado exitosamente",
      });
    } catch (error: any) {
      // Extraer el mensaje de error
      const errorMessage =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Ocurrió un error al actualizar el cliente";

      showToast({
        type: "danger",
        title: "Error al actualizar cliente",
        description: errorMessage,
        timeout: 5000,
      });
    }
  };

  const markErrorFieldsAsTouched = (errors: any) => {
    let firstErrorField = "";

    const markFieldsAsTouched = (errorObj: any, prefix = "") => {
      Object.keys(errorObj).forEach((key) => {
        const fieldPath = prefix ? `${prefix}.${key}` : key;
        const error = errorObj[key];

        if (error && typeof error === "object" && error.message) {
          // Este campo tiene error, marcarlo como touched
          const currentValue = form.getValues(fieldPath as any);
          form.setValue(fieldPath as any, currentValue, {
            shouldTouch: true,
            shouldValidate: true,
            shouldDirty: true,
          });

          // Guardar el primer campo con error para hacer focus
          if (!firstErrorField) {
            firstErrorField = fieldPath;
          }
        } else if (error && typeof error === "object" && !error.message) {
          // Es un objeto anidado, continuar recursivamente
          markFieldsAsTouched(error, fieldPath);
        }
      });
    };

    markFieldsAsTouched(errors);

    // Hacer focus en el primer campo con error
    if (firstErrorField) {
      setTimeout(() => {
        const element = document.querySelector(
          `[name="${firstErrorField}"]`,
        ) as HTMLElement;
        if (element) {
          element.focus();
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    }
  };

  const handleSave = () => {
    // Usar handleSubmit para activar correctamente las validaciones
    form.handleSubmit(
      // Si es válido, procesar los datos
      async (data: any) => {
        if (client) {
          await handleUpdate(data.data, data.data?.coRepresentatives || []);
        } else {
          await handleCreate(data.data, data.data?.coRepresentatives || []);
        }
      },
      // Si hay errores, marcar campos como touched
      (errors) => {
        markErrorFieldsAsTouched(errors);
      },
    )();
  };

  useEffect(() => {
    if (selectedProperty) {
      setCreate(true);
    }
  }, [selectedProperty]);

  if (create)
    return (
      selectedProperty &&
      create && (
        <CreateProperty
          property={selectedProperty}
          owner={selectedProperty.id}
          onBack={() => {
            setCreate(false);
            setSelectedProperty(null);
            setBreadcrumbs([
              { label: "Clientes", href: "/clients" },
              { label: clientTypeLabel, href: "" },
              { label: clientName, href: "", isCurrent: true },
            ]);
          }}
          typeCreate={
            selectedProperty.rol === "RENTAL"
              ? PropertyTypeEnum.RENT
              : PropertyTypeEnum.GUARANTEE
          }
        />
      )
    );

  return (
    <div className="flex flex-col justify-start items-start gap-4 w-full">
      <ButtonBack onClick={onBack} />
      <div className="flex gap-4 w-full">
        {/* Panel de Datos básicos */}
        <div className="bg-light-neutral9 p-5 rounded-lg w-full">
          {/* <div className="bg-light-neutral9 p-5 rounded-lg w-full max-w-5xl"> */}
          <div
            className={`mb-4 flex items-center gap-2 px-4 ${
              mode === "edit" ? "justify-between" : "justify-start"
            }`}
          >
            <div className="flex items-center gap-2">
              <AtTypographic level="h1" color="neutral1">
                Datos básicos
              </AtTypographic>
              {tagsClient.map((tag) => {
                const tagConfig = tagConfigMap[
                  tag as keyof typeof tagConfigMap
                ] || {
                  label: tag,
                  color: "gray" as Color,
                  tailwindClass: "",
                };
                return (
                  <AtChip
                    key={tag}
                    variant="solid"
                    size="sm"
                    radius="sm"
                    color={tagConfig.color}
                    // className={`${tagConfig.tailwindClass} flex items-center justify-center rounded-[4px] border-none text-xs font-semibold text-light-neutral9 shadow-none`}
                  >
                    {tagConfig.label}
                  </AtChip>
                );
              })}
            </div>
            {mode === "edit" && (
              <NewClientModal
                roles={tagsClient}
                onConfirm={(selected, roles) => {
                  const all = [tagsClient[0], ...roles].filter(Boolean);
                  const unique = Array.from(new Set(all));
                  setTagsClient(unique);
                }}
              />
            )}
          </div>

          <div className="overflow-visible scroll-m-2">
            <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
              <div className="p-4">
                <OrForm
                  form={form as any}
                  onFileSelect={handleFileSelect}
                  inputs={inputsForForm as any}
                  readOnly={mode === "view"}
                />
                {typeForm === "persona-moral" && (
                  <>
                    <OrForm
                      form={form as any}
                      onFileSelect={handleFileSelect}
                      inputs={[coRepresentativesFieldArray] as any}
                      readOnly={mode === "view"}
                    />
                    <OrForm
                      form={form as any}
                      onFileSelect={handleFileSelect}
                      inputs={inputsCreateLegal2 as any}
                      readOnly={mode === "view"}
                    />
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-2 bg-default-50 p-3 border-default-100 border-t font">
              {mode === "view" ? (
                <>
                  <AtButton
                    onClick={toggleEditMode}
                    className="flex-1 bg-light-blue4 text-white"
                  >
                    Editar datos
                  </AtButton>
                  <AtButton
                    variant="flat"
                    className="flex-1 bg-light-blue1 text-white"
                    onClick={() => setIsRequestDataOpen(true)}
                  >
                    Solicitar al cliente sus datos
                  </AtButton>
                  <AtButton
                    isIconOnly
                    variant="flat"
                    className="bg-light-blue1 text-white"
                    onClick={() => generateClientPDF(client, tagsClient)}
                  >
                    <AtIcon
                      library="iconify"
                      name="lucide:download"
                      size={14}
                    />
                  </AtButton>
                </>
              ) : (
                <AtButton
                  onClick={handleSave}
                  className="flex-1 bg-light-blue4 text-white"
                  fullWidth
                >
                  Guardar datos
                </AtButton>
              )}
            </div>
          </div>
        </div>

        {/* Paneles de "Operaciones" y "Propiedades" */}
        <div className="flex flex-col gap-4 w-full">
          {/* Panel de Operaciones */}
          <div className="flex flex-col gap-2 bg-light-neutral9 p-5 rounded-lg h-1/2">
            <TabsFilter
              elements={simpleTabs2}
              variant="bordered"
              onChangeTabs={() => {}}
              radius="md"
              className="bg-Black"
            />
            <div className="flex flex-col gap-2">
              <MlSearchBar
                buttons={[
                  {
                    children: "Filtros",

                    variant: "ghost",
                    onClick: () => {},
                    icon: {
                      name: "material-symbols:page-info-outline-rounded",
                      library: "iconify",
                      color: "neutral1",
                      colorSource: "text-color",
                    },
                  },
                  {
                    children: "",

                    variant: "solid",
                    onClick: () => {},
                    className: "w-fit",
                    icon: {
                      name: "material-symbols:add-circle-outline-rounded",
                      library: "iconify",
                      color: "neutral9",
                      colorSource: "text-color",
                    },
                  },
                ]}
                iconButtons={[
                  {
                    icon: {
                      name: "material-symbols:format-list-bulleted-rounded",
                      library: "iconify",
                      color: "blue4",
                    },
                    color: "neutral9",
                    onClick: () => setModeList("table"),
                    key: "table",
                    variant: modeList === "table" ? "bordered" : "solid",
                    isIconOnly: true,
                  },
                  {
                    icon: {
                      name: "material-symbols:grid-view-outline-rounded",
                      library: "iconify",
                      color: "blue4",
                    },
                    color: "neutral1",
                    onClick: () => setModeList("cards"),
                    key: "cards",
                    variant: modeList === "cards" ? "bordered" : "solid",
                    isIconOnly: true,
                  },
                ]}
              />
              <MlTable
                columns={[]}
                data={[]}
                pageSize={9}
                totalItems={0}
                emptyContent={
                  <div className="flex flex-col justify-center items-center gap-4 h-20">
                    <AtButton
                      onPress={() => {}}
                      variant="light"
                      className="font-semibold text-light-blue4 hover:text-light-blue2 text-xs hover:underline"
                    >
                      Nueva operación
                    </AtButton>
                  </div>
                }
                bodyClassName="h-20"
              />
            </div>
          </div>

          {/* Panel de Propiedades */}
          <div className="flex flex-col gap-2 bg-light-neutral9 p-5 rounded-lg h-1/2 min-h-0">
            <TabsFilter
              elements={simpleTabs3}
              variant="bordered"
              onChangeTabs={setFilter}
              radius="md"
              className="bg-Black"
            />
            <div className="flex flex-col flex-1 gap-2 min-h-0">
              <MlSearchBar
                buttons={[
                  {
                    children: "Filtros",

                    variant: "ghost",
                    onClick: () => {},
                    icon: {
                      name: "material-symbols:page-info-outline-rounded",
                      library: "iconify",
                      color: "neutral1",
                      colorSource: "text-color",
                    },
                  },
                  {
                    children: "",

                    variant: "solid",
                    onClick: () => {
                      if (filter === "all-propiedades" && setIsOpen) {
                        return setIsOpen(true);
                      } else if (filter === "in-renta") {
                        setTypeCreate!(PropertyTypeEnum.RENT);
                        return setIsCreate!(true);
                      } else if (filter === "in-garantie") {
                        setTypeCreate!(PropertyTypeEnum.GUARANTEE);
                        return setIsCreate!(true);
                      }
                    },
                    className: "w-fit",
                    icon: {
                      name: "material-symbols:add-circle-outline-rounded",
                      library: "iconify",
                      color: "neutral9",
                      colorSource: "text-color",
                    },
                  },
                ]}
                iconButtons={[
                  {
                    icon: {
                      name: "material-symbols:format-list-bulleted-rounded",
                      library: "iconify",
                      color: "blue4",
                    },
                    color: "neutral9",
                    onClick: () => setModeList("table"),
                    key: "table",
                    variant: modeList === "table" ? "bordered" : "solid",
                    isIconOnly: true,
                  },
                  {
                    icon: {
                      name: "material-symbols:grid-view-outline-rounded",
                      library: "iconify",
                      color: "blue4",
                    },
                    color: "neutral1",
                    onClick: () => setModeList("cards"),
                    key: "cards",
                    variant: modeList === "cards" ? "bordered" : "solid",
                    isIconOnly: true,
                  },
                ]}
              />
              <div className="flex flex-1 min-h-0 overflow-hidden scroll-m-2">
                <div className="flex flex-col flex-1 gap-2 [&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 min-h-0 max-h-[170px] overflow-y-auto scroll-ml-2 [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
                  {!loadingProperties ? (
                    allProperties?.map((property: Property) => {
                      return (
                        <div
                          key={property.id}
                          onClick={() => {
                            setSelectedProperty(property);
                          }}
                          className=""
                        >
                          <CardProperties property={property} />
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex flex-col gap-2">
                      <Skeleton className="rounded-lg">
                        <div className="bg-light-neutral9 rounded-lg h-20" />
                      </Skeleton>
                      <Skeleton className="rounded-lg">
                        <div className="bg-light-neutral9 rounded-lg h-20" />
                      </Skeleton>
                    </div>
                  )}
                  {((!allProperties && !loadingProperties) ||
                    allProperties?.length === 0) && (
                    <div className="flex flex-col flex-1 justify-center items-center gap-4 h-40">
                      <AtButton
                        onPress={() => {
                          if (filter === "all-propiedades" && setIsOpen) {
                            return setIsOpen(true);
                          } else if (filter === "in-renta") {
                            setTypeCreate!(PropertyTypeEnum.RENT);
                            return setIsCreate!(true);
                          } else if (filter === "in-garantie") {
                            setTypeCreate!(PropertyTypeEnum.GUARANTEE);
                            return setIsCreate!(true);
                          }
                        }}
                        variant="light"
                        className="mx-5 font-semibold text-light-blue4 hover:text-light-blue2 text-xs hover:underline"
                      >
                        Nueva propiedad
                      </AtButton>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RequestDataModal
        open={isRequestDataOpen}
        onClose={() => setIsRequestDataOpen(false)}
        defaultEmail={client?.email}
        typeOfProspect={TypeOfProspect.TENANT}
        personType={
          typeForm === "persona-moral" ? PersonType.MORAL : PersonType.FISICA
        }
      />
    </div>
  );
};

export default NewClient;
