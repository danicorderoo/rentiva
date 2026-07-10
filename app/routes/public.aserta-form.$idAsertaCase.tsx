import { useParams } from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { OrForm } from "~/lib/atomic/organisms";
import {
  AtButton,
  AtChip,
  AtIcon,
  AtLoader,
  AtTypographic,
} from "~/lib/atomic/atoms";
import { Checkbox } from "@heroui/checkbox";
import { usePublicApolloClient } from "~/hooks";
import { useAserta } from "~/hooks/useAserta";
import { useInterval } from "~/hooks/useInterval";
import type { AsertaProspectInput } from "~/api/aserta/types";
import { FormBanner, NationalityCombo } from "~/components";
import { createPostalCodeFields } from "~/utils/forms/addressFields";

// Dirección validada por código postal: autocompleta estado, municipio y colonia.
const asertaAddress = createPostalCodeFields({
  groupKey: "publicAsertaAddress",
  zipFieldName: "address.zipCode",
  stateFieldName: "address.state",
  municipalityFieldName: "address.municipality",
  neighborFieldName: "address.neighborhood",
  municipalityLabel: "Ciudad o municipio",
  required: true,
});
import ModalCustom from "~/components/ModalCustom";

type AsertaFormValues = Omit<AsertaProspectInput, "idAsertaCase">;

function toDateString(d: any): string | undefined {
  if (!d) return undefined;
  if (typeof d === "string") {
    // Convertir formato ISO YYYY-MM-DD a MM/DD/YYYY
    const isoMatch = d.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) return `${isoMatch[2]}/${isoMatch[3]}/${isoMatch[1]}`;
    return d;
  }
  const month = String(d.month).padStart(2, "0");
  const day = String(d.day).padStart(2, "0");
  const year = String(d.year);
  return `${month}/${day}/${year}`;
}

function AsertaFormContent({
  idAsertaCase,
  rent,
  token,
  prospectEmail,
}: {
  idAsertaCase: string;
  rent?: number | null;
  token: string;
  prospectEmail?: string | null;
}) {
  const form = useForm<AsertaFormValues>({
    mode: "onChange",
  });

  // Correo que la inmobiliaria definió al enviar el formulario: viene
  // pre-llenado y no se puede modificar.
  useEffect(() => {
    if (prospectEmail) {
      form.setValue("email", prospectEmail, { shouldValidate: true });
    }
  }, [prospectEmail]);
  const {
    sendProspectDataToAserta,
    sendAsertaEmailToGuarantor,
    requestRating,
  } = useAserta();
  const [sendProspect, { loading }] = sendProspectDataToAserta;
  const [sendEmailToGuarantor, { loading: loadingGuarantor }] =
    sendAsertaEmailToGuarantor;
  const [doRequestRating, { data: ratingData, loading: loadingRating }] =
    requestRating;
  const [initialCheckDone, setInitialCheckDone] = useState(false);
  const [selectedNationality, setSelectedNationality] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [approved, setApproved] = useState(false);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [savedObligados, setSavedObligados] = useState<
    { nombre: string; tipo: string }[]
  >([]);

  const caseStatus = ratingData?.requestRating?.status;

  const isApprovedStatus =
    caseStatus != null &&
    ["APPROVED", "COMPLETED", "RATING_DONE", "CALIFIED_APPROVED"].includes(
      caseStatus,
    );
  const ratingMessage = ratingData?.requestRating?.message ?? null;
  const needsObligadoSolidario =
    ratingData !== undefined &&
    ((caseStatus != null &&
      ["CALIFIED_NEEDS_GUARANTOR", "NEEDS_GUARANTOR"].includes(caseStatus)) ||
      (caseStatus === null &&
        !!ratingMessage &&
        ratingMessage.toLowerCase().includes("obligado solidario")));
  const isNullStatusRejected =
    ratingData !== undefined &&
    caseStatus === null &&
    !!ratingMessage &&
    !needsObligadoSolidario;
  const isRejectedStatus =
    isNullStatusRejected ||
    (caseStatus != null &&
      ["REJECTED", "DENIED", "DECLINED"].includes(caseStatus));
  const effectiveApproved = approved || isApprovedStatus;
  const effectiveRejected = isRejectedStatus;
  const effectiveDuplicate = isDuplicate;

  // Validate current status on mount before rendering the form
  useEffect(() => {
    if (!idAsertaCase) return;
    doRequestRating({
      variables: { data: { idAsertaCase, renewalStatus: "N" } },
    }).finally(() => setInitialCheckDone(true));
  }, [idAsertaCase]);

  // Poll requestRating immediately when submitted, then every 5s until resolved
  useEffect(() => {
    if (!submitted) return;
    doRequestRating({
      variables: { data: { idAsertaCase, renewalStatus: "N" } },
    });
  }, [submitted]);

  useInterval(
    () => {
      doRequestRating({
        variables: { data: { idAsertaCase, renewalStatus: "N" } },
      });
    },
    submitted &&
      !effectiveApproved &&
      !effectiveDuplicate &&
      !effectiveRejected &&
      !needsObligadoSolidario
      ? 20000
      : null,
  );

  useEffect(() => {
    if (ratingData === undefined) return;
    if (caseStatus === "REGISTER_PROSPECT") {
      setIsDuplicate(true);
      setSubmitted(false);
      return;
    }
    if (
      caseStatus != null &&
      ["APPROVED", "COMPLETED", "RATING_DONE", "CALIFIED_APPROVED"].includes(
        caseStatus,
      )
    ) {
      setApproved(true);
      setSubmitted(true);
      return;
    }
    if (
      caseStatus != null &&
      ["REJECTED", "DENIED", "DECLINED"].includes(caseStatus)
    ) {
      setSubmitted(true);
      return;
    }
    if (needsObligadoSolidario || isNullStatusRejected) {
      setSubmitted(true);
    }
  }, [ratingData, caseStatus, needsObligadoSolidario, isNullStatusRejected]);

  const obligadosEmailForm = useForm<{
    emails: { nombre: string; email: string }[];
  }>({
    defaultValues: { emails: [] },
  });

  const obligadoEmailForm = useForm<{ email: string }>({
    defaultValues: { email: "" },
  });

  const isNonMexican =
    Boolean(selectedNationality) &&
    selectedNationality.toLowerCase() !== "mexicana";

  const handleNationalityChange = (value: string) => {
    setSelectedNationality(value);
    form.setValue("nationality", value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const inputs = useMemo(
    () =>
      [
        {
          type: "component",
          name: "banner-contact",
          component: FormBanner,
          componentProps: { number: 1, title: "Datos de contacto" },
        },
        [
          {
            type: "text",
            name: "email",
            variant: "bordered",
            input: {
              placeholder: "Ingresa tu correo electrónico",
              // Solo editable si el caso no trae el correo definido por la
              // inmobiliaria (casos antiguos sin prospectEmail).
              isReadOnly: !!prospectEmail,
            },
            labeled: { label: { title: "Correo electrónico" }, required: true },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Correo electrónico inválido",
              },
            },
          },
          {
            type: "text",
            name: "phone",
            variant: "bordered",
            input: { placeholder: "Ingresa tu teléfono celular" },
            labeled: { label: { title: "Teléfono" }, required: true },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^\d{10}$/,
                message: "Debe tener exactamente 10 dígitos",
              },
            },
          },
        ],
        {
          type: "component",
          name: "banner-personal",
          component: FormBanner,
          componentProps: { number: 2, title: "Datos personales" },
        },
        [
          {
            type: "text",
            name: "name",
            variant: "bordered",
            input: { placeholder: "Ingresa tu primer nombre" },
            labeled: { label: { title: "Primer nombre" }, required: true },
            rules: {
              required: "Campo requerido",
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
              pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
                message: "Solo se permiten letras",
              },
            },
          },
          {
            type: "text",
            name: "secondName",
            variant: "bordered",
            input: { placeholder: "(Opcional)" },
            labeled: { label: { title: "Segundo nombre" } },
            rules: {
              pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/,
                message: "Solo se permiten letras",
              },
            },
          },
        ],
        [
          {
            type: "text",
            name: "lastName",
            variant: "bordered",
            input: { placeholder: "Ingresa tu primer apellido" },
            labeled: { label: { title: "Primer apellido" }, required: true },
            rules: {
              required: "Campo requerido",
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
              pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
                message: "Solo se permiten letras",
              },
            },
          },
          {
            type: "text",
            name: "secondLastName",
            variant: "bordered",
            input: { placeholder: "Ingresa tu segundo apellido" },
            labeled: { label: { title: "Segundo apellido" } },
            rules: {
              pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/,
                message: "Solo se permiten letras",
              },
            },
          },
        ],
        [
          {
            type: "select",
            name: "residenceType",
            variant: "bordered",
            input: { placeholder: "Selecciona una opción" },
            labeled: { label: { title: "Tipo de persona" }, required: true },
            rules: { required: "Campo requerido" },
            options: [
              { value: "fisica", label: "Persona física" },
              { value: "moral", label: "Persona moral" },
            ],
          },
          {
            type: "select",
            name: "occupation",
            variant: "bordered",
            input: { placeholder: "Selecciona una opción" },
            labeled: { label: { title: "Ocupación" }, required: true },
            rules: { required: "Campo requerido" },
            options: [
              { value: "asalariado", label: "Asalariado" },
              {
                value: "actividad_empresarial",
                label: "Actividad empresarial",
              },
              { value: "honorarios", label: "Honorarios" },
              { value: "no_aplica", label: "No aplica" },
            ],
          },
          {
            type: "component",
            name: "nationality",
            component: NationalityCombo,
            componentProps: { onNationalityChange: handleNationalityChange },
            labeled: {
              label: { title: "País de nacionalidad" },
              required: true,
            },
          },
        ],
        ...(isNonMexican
          ? [
              [
                {
                  type: "text",
                  name: "nue",
                  variant: "bordered",
                  labeled: {
                    label: { title: "Número Único de Extranjero" },
                    required: true,
                  },
                  input: {
                    placeholder: "Ingresa tu Número Único de Extranjero",
                  },
                  rules: { required: "Campo requerido" },
                },
                {
                  type: "text",
                  name: "recidenceNumber",
                  variant: "bordered",
                  labeled: {
                    label: { title: "Número de residencia" },
                    required: true,
                  },
                  input: { placeholder: "Ingresa tu número de residencia" },
                  rules: { required: "Campo requerido" },
                },
              ],
              [
                {
                  type: "select",
                  name: "residenceType",
                  variant: "bordered",
                  input: {
                    placeholder: "Selecciona tu tipo de residencia en México",
                  },
                  labeled: {
                    label: { title: "Tipo de residencia" },
                    required: true,
                  },
                  rules: { required: "Campo requerido" },
                  options: [
                    {
                      value: "temporal_rentada",
                      label: "Residencia temporal (vivienda rentada)",
                    },
                    {
                      value: "temporal_empresa",
                      label: "Residencia temporal (proporcionada por empresa)",
                    },
                    {
                      value: "permanente_rentada",
                      label: "Residencia permanente (vivienda rentada)",
                    },
                    {
                      value: "permanente_propia",
                      label: "Residencia permanente (propiedad propia)",
                    },
                    {
                      value: "familiar",
                      label: "Vive con familiares o conocidos",
                    },
                    {
                      value: "temporal_airbnb",
                      label: "Alojamiento temporal (Airbnb / hotel)",
                    },
                    {
                      value: "compartida",
                      label: "Vivienda compartida (roomies)",
                    },
                    { value: "otro", label: "Otro" },
                  ],
                },
                {
                  type: "date",
                  name: "cardExpirationDate",
                  variant: "bordered",
                  labeled: {
                    label: { title: "Vencimiento de tarjeta" },
                    required: true,
                  },
                  rules: { required: "Campo requerido" },
                },
              ],
            ]
          : []),
        [
          {
            type: "date",
            name: "birthDate",
            variant: "bordered",
            labeled: {
              label: { title: "Fecha de nacimiento" },
              required: true,
            },
            rules: { required: "Campo requerido" },
          },
          {
            type: "text",
            name: "curp",
            variant: "bordered",
            labeled: { label: { title: "CURP" }, required: true },
            input: { placeholder: "Ingresa tu número CURP" },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/i,
                message: "CURP inválido (18 caracteres)",
              },
            },
          },
          {
            type: "text",
            name: "rfc",
            variant: "bordered",
            labeled: { label: { title: "RFC" }, required: true },
            input: { placeholder: "Ingresa tu número RFC" },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i,
                message: "RFC inválido (12 o 13 caracteres)",
              },
            },
          },
        ],
        {
          type: "component",
          name: "banner-address",
          component: FormBanner,
          componentProps: { number: 3, title: "Dirección actual" },
        },
        {
          type: "text",
          name: "address.google",
          variant: "bordered",
          input: { placeholder: "Calle y número del inmueble" },
          labeled: {
            label: { title: "Búsqueda por Google Maps" },
            required: true,
          },
          rules: { required: "Campo requerido" },
        },
        [
          {
            type: "text",
            name: "address.street",
            variant: "bordered",
            input: { placeholder: "Calle y número del inmueble" },
            labeled: { label: { title: "Calle" }, required: true },
            rules: { required: "Campo requerido" },
          },
          {
            type: "text",
            name: "address.exteriorNumber",
            variant: "bordered",
            input: { placeholder: "Número exterior del inmueble" },
            labeled: { label: { title: "Número exterior" }, required: true },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^[0-9]+[A-Za-z]?(-[A-Za-z0-9]+)?$/,
                message: "Número exterior inválido (ej: 123, 45A)",
              },
            },
          },
        ],
        [
          {
            type: "text",
            name: "address.interiorNumber",
            variant: "bordered",
            input: { placeholder: "Número interior del inmueble" },
            labeled: { label: { title: "Número interior" }, required: true },
            rules: {
              required: "Campo requerido",
              pattern: {
                value: /^[A-Za-z0-9\s\-.]+$/,
                message: "Número interior inválido",
              },
            },
          },
          asertaAddress.zip,
        ],
        [
          asertaAddress.state,
          asertaAddress.municipality,
          asertaAddress.colonia,
          {
            type: "float",
            name: "address.currentSquareMeters",
            variant: "bordered",
            input: { placeholder: "m²" },
            labeled: {
              label: { title: "Metros cuadrados" },
              required: true,
              description: { title: "m² (metros cuadrados)" },
            },
            rules: {
              required: "Campo requerido",
              min: { value: 1, message: "Debe ser mayor a 0" },
            },
          },
        ],
        {
          type: "component",
          name: "banner-obligado",
          component: FormBanner,
          componentProps: {
            number: 4,
            title: "Obligado solidario (Responder solo en el caso de tener)",
          },
        },
        [
          {
            type: "text",
            name: "obligadoNombre",
            variant: "bordered",
            labeled: { label: { title: "Nombre del obligado solidario" } },
            input: { placeholder: "Nombre completo" },
            rules: {
              pattern: {
                value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/,
                message: "Solo se permiten letras",
              },
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
            },
          },
          {
            type: "select",
            name: "obligadoTipo",
            variant: "bordered",
            input: { placeholder: "Selecciona una opción" },
            labeled: { label: { title: "Tipo de persona" } },
            options: [
              { value: "fisica", label: "Persona física" },
              { value: "moral", label: "Persona moral" },
            ],
          },
        ],
      ] as any,
    [isNonMexican, handleNationalityChange, prospectEmail],
  );

  const onSubmit = async (values: AsertaFormValues) => {
    const { obligadoNombre, obligadoTipo, ...rest } = values as any;
    const validObligados = obligadoNombre?.trim()
      ? [{ nombre: obligadoNombre.trim(), tipo: obligadoTipo ?? "" }]
      : [];

    try {
      const data: AsertaProspectInput = {
        idAsertaCase,
        name: rest.name,
        secondName: rest.secondName,
        lastName: rest.lastName,
        secondLastName: rest.secondLastName,
        email: rest.email,
        phone: rest.phone,
        rfc: rest.rfc,
        curp: rest.curp,
        occupation: rest.occupation,
        nationality: rest.nationality,
        residenceType: rest.residenceType,
        birthDate: toDateString(rest.birthDate),
        cardExpirationDate: toDateString(rest.cardExpirationDate),
        nue: rest.nue,
        recidenceNumber: rest.recidenceNumber,
        rent: rent ?? (rest.rent ? Number(rest.rent) : undefined),
        address: rest.address
          ? {
              street: rest.address.street,
              exteriorNumber: rest.address.exteriorNumber,
              interiorNumber: rest.address.interiorNumber,
              zipCode: rest.address.zipCode,
              neighborhood: rest.address.neighborhood,
              municipality: rest.address.municipality,
              state: rest.address.state,
              currentSquareMeters: rest.address.currentSquareMeters
                ? Number(rest.address.currentSquareMeters)
                : 0,
            }
          : undefined,
      };

      await sendProspect({ variables: { data } });
      addToast({
        title: "Solicitud enviada",
        description: "Tus datos han sido enviados correctamente.",
        color: "success",
        timeout: 4000,
      });
      setSavedObligados(validObligados);
      obligadosEmailForm.reset({
        emails: validObligados.map((o) => ({ nombre: o.nombre, email: "" })),
      });
      setSubmitted(true);
    } catch (err: any) {
      const message: string =
        err?.graphQLErrors?.[0]?.message ?? err?.message ?? "";
      if (message.toLowerCase().includes("correo electrónico ya existe")) {
        setIsDuplicate(true);
        return;
      }
      addToast({
        title: "Error",
        description: "No se pudo enviar la solicitud. Intenta nuevamente.",
        color: "danger",
        timeout: 4000,
      });
    }
  };

  if (!initialCheckDone || loadingRating) {
    return (
      <div className="flex justify-center items-center bg-light-blue8 min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  if (submitted && effectiveApproved) {
    const fullName =
      [form.getValues("name"), form.getValues("lastName")]
        .filter(Boolean)
        .join(" ") || "Nombre y apellido";

    return (
      <div className="relative bg-light-neutral9 px-4 py-12 min-h-screen">
        <div className="mx-auto w-full max-w-[911px]">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Formulario del inquilino
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con la operación.
                </AtTypographic>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-gray-100 px-4 py-2 rounded-xl">
              <AtTypographic level="span" className="px-2 text-gray-400">
                Datos
              </AtTypographic>
              <AtTypographic level="span" className="px-2 text-gray-900">
                En revisión
              </AtTypographic>
            </div>
          </div>
          <div className="flex items-center gap-12 w-full">
            <div className="flex-shrink-0 rounded-2xl w-[300px] h-[420px] overflow-hidden">
              <img
                src="/images/approved.svg"
                alt="Aprobado"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-10 w-full max-w-[471px]">
              <AtTypographic level="h2" color="neutral2">
                ¡Tu solicitud fue aprobada!
              </AtTypographic>
              <div className="flex justify-between items-center bg-light-neutral8 px-4 py-2 rounded-lg">
                <AtTypographic level="span" color="neutral1">
                  Solicitud enviada: aprobada
                </AtTypographic>
                <AtChip variant="solid" color="green1" radius="sm">
                  Aprobado
                </AtChip>
              </div>
              <div>
                <AtTypographic level="p" color="neutral2">
                  {fullName}
                </AtTypographic>
                <AtTypographic level="p" color="neutral2">
                  Inquilino
                </AtTypographic>
              </div>
              <AtTypographic
                level="p"
                color="neutral2"
                className="leading-relaxed"
              >
                Tu solicitud ha sido aprobada para alquilar un inmueble con
                RG.Tu solicitud ha sido aprobada para alquilar un inmueble con
                RG por un monto de:{" "}
              </AtTypographic>
              <p className="font-semibold text-light-neutral2 text-base leading-relaxed">
                {rent && (
                  <AtTypographic level="span" color="neutral2">
                    ${rent.toLocaleString("en-US")} MXN
                  </AtTypographic>
                )}
              </p>
            </div>
          </div>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  if (submitted && needsObligadoSolidario) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Formulario del inquilino
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con la operación.
                </AtTypographic>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
              <AtTypographic level="span" className="px-2 text-gray-400">
                Datos
              </AtTypographic>
              <AtTypographic level="span" className="px-2 text-gray-900">
                En revisión
              </AtTypographic>
            </div>
          </div>

          <Card className="shadow-none mt-4">
            <CardBody className="px-8 py-6">
              <div className="flex justify-between items-start">
                <div>
                  <AtTypographic level="h2" className="text-gray-800">
                    Solicitud enviada: en pre-aprobación
                  </AtTypographic>
                  <AtTypographic level="p" className="mt-1 text-gray-500">
                    Estamos revisando tu información. Te notificaremos en breve.
                  </AtTypographic>
                  <AtTypographic level="p" className="mt-0.5 text-gray-700">
                    No cierre esta pestaña.
                  </AtTypographic>
                </div>
                <AtChip variant="solid" color="blue4" radius="sm">
                  En revisión ...
                </AtChip>
              </div>
            </CardBody>
          </Card>

          <Card className="shadow-none mt-4">
            <CardBody className="px-8 py-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <AtTypographic level="h2" className="text-gray-800">
                    Se requiere un obligado solidario
                  </AtTypographic>
                  <AtTypographic level="p" className="mt-1 text-gray-500">
                    El inquilino no obtuvo calificación aprobatoria. Para
                    continuar con la operación es necesario un obligado
                    solidario apto.
                  </AtTypographic>
                </div>
                <AtChip variant="solid" color="fbYellow1" radius="sm">
                  Pendiente
                </AtChip>
              </div>
              <div className="mb-4">
                <AtTypographic level="h2" className="text-gray-800">
                  Enviar formulario al obligado solidario
                </AtTypographic>
                <AtTypographic level="p" className="mt-1 text-gray-500">
                  El obligado solidario deberá llenar sus datos personales y
                  completar el proceso biométrico. Ingresa su correo electrónico
                  para enviarle el formulario.
                </AtTypographic>
              </div>
              <OrForm
                form={obligadoEmailForm as any}
                inputs={[
                  {
                    type: "text",
                    name: "email",
                    variant: "bordered",
                    labeled: {
                      label: { title: "Correo del obligado solidario" },
                      required: true,
                    },
                    input: { placeholder: "correo@ejemplo.com" },
                    rules: {
                      required: "Campo requerido",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Correo inválido",
                      },
                    },
                  } as any,
                ]}
              />
              <div className="flex justify-end mt-4">
                <AtButton
                  color="blue4"
                  variant="solid"
                  isLoading={loadingGuarantor}
                  onClick={obligadoEmailForm.handleSubmit(async (vals) => {
                    try {
                      await sendEmailToGuarantor({
                        variables: {
                          data: { idAsertaCase, email: vals.email },
                        },
                      });
                      addToast({
                        title: "Formulario enviado",
                        description: `Se envió el formulario a ${vals.email}`,
                        color: "success",
                        timeout: 4000,
                      });
                    } catch {
                      addToast({
                        title: "Error",
                        description: `No se pudo enviar a ${vals.email}`,
                        color: "danger",
                        timeout: 4000,
                      });
                    }
                  })}
                >
                  Enviar formulario al obligado solidario
                </AtButton>
              </div>
            </CardBody>
          </Card>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  if (submitted && effectiveRejected) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Formulario del inquilino
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con la operación.
                </AtTypographic>
              </div>
            </div>
          </div>

          <Card className="shadow-none mt-4">
            <CardBody className="px-8 py-6">
              <div className="flex justify-between items-start">
                <div>
                  <AtTypographic level="h2" color="neutral1">
                    Solicitud enviada: rechazada
                  </AtTypographic>
                  <AtTypographic level="p" color="neutral2" className="mt-1">
                    Tu solicitud ha sido revisada y no cumple con los requisitos
                    necesarios
                  </AtTypographic>
                </div>
                <AtChip variant="solid" color="fbRed2" radius="sm">
                  Rechazado
                </AtChip>
              </div>
            </CardBody>
          </Card>

          <Card className="bg-light-fbYellow3 shadow-none mt-4">
            <CardBody className="flex flex-col gap-3 px-8 py-6">
              <AtTypographic level="h2" className="text-light-fbOrage1">
                Tu solicitud no ha sido aprobada
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-700">
                Lamentamos informarte que tu solicitud ha sido{" "}
                <AtTypographic level="span" className="text-light-fbOrage1">
                  rechazada
                  {rent
                    ? ` para la renta de $${rent.toLocaleString("en-US")}.`
                    : "."}
                </AtTypographic>
              </AtTypographic>
              {ratingMessage && (
                <AtTypographic
                  level="p"
                  className="bg-white px-4 py-3 rounded-lg text-gray-700"
                >
                  {ratingMessage}
                </AtTypographic>
              )}
              <AtTypographic level="p" className="text-gray-700">
                Tu solicitud no cumple con los requisitos necesarios en este
                momento.
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-700">
                Puede continuar su operación con nuestras pólizas R Blue, R
                Silver o R Black.
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-800">
                Si tienes alguna duda o necesitas más información, por favor
                contactar con tu asesor inmobiliario.
              </AtTypographic>
            </CardBody>
          </Card>

          <div className="flex justify-center mt-8">
            <AtButton color="blue4" variant="solid" className="px-12">
              Contactar asesor inmobiliario
            </AtButton>
          </div>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Formulario del inquilino
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con la operación.
                </AtTypographic>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
              <AtTypographic level="span" className="px-2 text-gray-400">
                Datos
              </AtTypographic>
              <AtTypographic level="span" className="px-2 text-gray-900">
                En revisión
              </AtTypographic>
            </div>
          </div>

          <Card className="shadow-none mt-4">
            <CardBody className="px-8 py-6">
              <div className="flex justify-between items-start">
                <div>
                  <AtTypographic level="h2" className="text-gray-800">
                    Solicitud enviada: en pre-aprobación
                  </AtTypographic>
                  <AtTypographic level="p" className="mt-1 text-gray-500">
                    Estamos revisando tu información. Te notificaremos en breve.
                  </AtTypographic>
                  <AtTypographic level="p" className="mt-0.5 text-gray-700">
                    No cierre esta pestaña.
                  </AtTypographic>
                </div>
                <AtChip
                  variant="solid"
                  color={
                    effectiveApproved
                      ? "green1"
                      : effectiveRejected
                      ? "fbRed2"
                      : "blue4"
                  }
                  radius="sm"
                >
                  {effectiveApproved
                    ? "Aprobado"
                    : effectiveRejected
                    ? "Rechazado"
                    : "En revisión ..."}
                </AtChip>
              </div>
            </CardBody>
          </Card>
          {savedObligados.length > 0 && (
            <Card className="shadow-none mt-4">
              <CardBody className="px-8 py-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <AtTypographic level="h2" className="text-gray-800">
                      Requiere obligado solidario
                    </AtTypographic>
                    <AtTypographic level="p" className="mt-1 text-gray-500">
                      Tu obligado solidario deberá llenar los mismos datos
                      personales y completar el proceso biométrico igual que tú.
                    </AtTypographic>
                  </div>
                  <AtChip variant="solid" color="fbYellow1" radius="sm">
                    Pendiente
                  </AtChip>
                </div>
                <OrForm
                  form={obligadosEmailForm as any}
                  inputs={[
                    {
                      type: "fieldArray",
                      name: "emails",
                      fieldTemplate: [
                        [
                          {
                            type: "text",
                            name: "email",
                            variant: "bordered",
                            labeled: {
                              label: { title: "Correo del obligado solidario" },
                              required: true,
                            },
                            input: { placeholder: "correo@ejemplo.com" },
                            rules: {
                              required: "Campo requerido",
                              pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Correo inválido",
                              },
                            },
                          },
                        ],
                      ],
                      defaultValues: { email: "" },
                    } as any,
                  ]}
                />
                <div className="flex justify-end items-center gap-4 mt-4">
                  <AtButton
                    variant="light"
                    color="blue4"
                    onClick={() => setSavedObligados([])}
                  >
                    Continuar sin obligado solidario
                  </AtButton>
                  <AtButton
                    color="blue4"
                    variant="solid"
                    isLoading={loadingGuarantor}
                    onClick={obligadosEmailForm.handleSubmit(async (vals) => {
                      for (const e of vals.emails) {
                        try {
                          await sendEmailToGuarantor({
                            variables: {
                              data: { idAsertaCase, email: e.email },
                            },
                          });
                          addToast({
                            title: "Formulario enviado",
                            description: `Se envió el formulario a ${e.email}`,
                            color: "success",
                            timeout: 4000,
                          });
                        } catch {
                          addToast({
                            title: "Error",
                            description: `No se pudo enviar a ${e.email}`,
                            color: "danger",
                            timeout: 4000,
                          });
                        }
                      }
                      setSavedObligados([]);
                    })}
                  >
                    Enviar formulario a obligado solidario
                  </AtButton>
                </div>
              </CardBody>
            </Card>
          )}

          {!effectiveApproved && !effectiveRejected && (
            <div className="flex justify-center items-center mt-6 h-[40vh]">
              <AtLoader variant="plus-icon" size="3xl" color="blue4" />
            </div>
          )}
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
      <div className="mx-auto max-w-[911px]">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Formulario del inquilino
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con la operación.
              </AtTypographic>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
            <AtTypographic level="span" className="px-2 text-gray-900">
              Datos
            </AtTypographic>
            <AtTypographic level="span" className="px-2 text-gray-400">
              En revisión
            </AtTypographic>
          </div>
        </div>
        <Card className="shadow-xl">
          <CardBody className="p-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <OrForm form={form as any} inputs={inputs} />
              <div className="flex items-start gap-2">
                <Checkbox
                  isSelected={acceptedTerms}
                  onValueChange={setAcceptedTerms}
                  color="primary"
                >
                  <AtTypographic level="span" className="text-gray-700">
                    Acepto los{" "}
                    <a href="#" className="font-medium text-blue-600 underline">
                      términos y condiciones
                    </a>{" "}
                    y el{" "}
                    <a href="#" className="font-medium text-blue-600 underline">
                      aviso de privacidad
                    </a>{" "}
                    de Rentiva{" "}
                    <AtTypographic level="span" className="text-red-500">
                      *
                    </AtTypographic>
                  </AtTypographic>
                </Checkbox>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <AtIcon name="material-symbols:lock-outline" color="neutral1" />
                <AtTypographic level="span">
                  <strong>Tu información está protegida</strong> y sólo será
                  utilizada para esta operación inmobiliaria
                </AtTypographic>
              </div>
              <div className="flex justify-between items-center pt-1">
                <AtTypographic level="span" className="text-red-500">
                  * Campos obligatorios
                </AtTypographic>
                <AtButton
                  type="submit"
                  color="blue4"
                  variant="solid"
                  size="md"
                  isLoading={loading}
                  isDisabled={!acceptedTerms}
                >
                  Pre-aprobar formulario
                </AtButton>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
      <img
        src="/images/public.svg"
        alt=""
        className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
      />
      <ModalCustom
        isOpen={effectiveDuplicate}
        onClose={() => setIsDuplicate(false)}
        widthClass="max-w-lg"
        heightClass="min-h-0"
        fullSteps={[
          {
            id: "duplicate",
            header: (
              <AtTypographic level="p" className="text-gray-900">
                Proceso duplicado
              </AtTypographic>
            ),
            body: (
              <div className="flex flex-col gap-4 py-2">
                <AtTypographic
                  level="p"
                  color="neutral2"
                  className="leading-relaxed"
                >
                  Ya existe un proceso en curso para este inquilino vinculado al
                  siguiente correo electrónico:
                </AtTypographic>
                <div className="bg-light-blue8 px-4 py-3 rounded-lg">
                  <AtTypographic level="p" color="neutral2">
                    {form.getValues("email") || "—"}
                  </AtTypographic>
                </div>
                <AtTypographic level="p" color="neutral2">
                  Para continuar, debe finalizar primero el proceso anterior,
                  puede realizar alguna de las siguientes acciones:
                </AtTypographic>
                <ul className="space-y-1 pl-4 text-light-neutral2 text-sm list-disc">
                  <li>Continuar el proceso que ya tenía iniciado.</li>

                  <li>
                    O comunicarse con Fidenza Fianzas al correo{" "}
                    <a
                      href="mailto:documentos@fidenza-demo.mx"
                      className="font-medium text-blue-600 underline"
                    >
                      documentos@fidenza-demo.mx
                    </a>{" "}
                    para que pueda liberar o redirigir el trámite y así poder
                    continuar con este nuevo proceso.
                  </li>
                </ul>
              </div>
            ),
            footer: (
              <AtButton
                color="blue4"
                variant="solid"
                onClick={() => setIsDuplicate(false)}
              >
                Regresar
              </AtButton>
            ),
          },
        ]}
      />
    </div>
  );
}

function AsertaFormResolver({ token }: { token: string }) {
  const { getAsertaTransaction } = useAserta();
  const [fetchTransaction, { data, loading, error }] = getAsertaTransaction;

  useEffect(() => {
    fetchTransaction({ variables: { token } });
  }, [token]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  if (error || !data?.getAsertaTransaction?.asertaCase?._id) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtTypographic level="p" className="text-gray-500">
          El enlace no es válido o ha expirado.
        </AtTypographic>
      </div>
    );
  }

  const {
    _id: idAsertaCase,
    rent,
    prospectEmail,
  } = data.getAsertaTransaction.asertaCase!;

  return (
    <AsertaFormContent
      idAsertaCase={idAsertaCase}
      rent={rent}
      token={token}
      prospectEmail={prospectEmail ?? data.getAsertaTransaction.prospect?.email}
    />
  );
}

export default function PublicAsertaForm() {
  const { idAsertaCase: token } = useParams<{ idAsertaCase: string }>();
  const client = usePublicApolloClient();

  if (!client || !token) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <ApolloProvider client={client}>
      <AsertaFormResolver token={token} />
    </ApolloProvider>
  );
}
