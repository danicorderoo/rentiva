import { SelectableIconCard } from "~/components";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { Divider } from "@heroui/divider";
import { Icon } from "@iconify/react";
import { AtButton, AtModal, AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { MlSearchBar } from "~/lib/atomic/molecules";
import { UseFormReturn } from "react-hook-form";
import type { FirebaseUser as User } from "~/config/firebase";
import {
  cardsDataProperty,
  cardsTramites,
  getRequiredFieldNames,
} from "../../../utils";
import { Step } from "../../../utils";
import SelectableTextCard from "~/components/SelectableTextCard";
import { useEffect, useState } from "react";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { AtIcon } from "~/lib/atomic/atoms";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { TransactionInput } from "~/api/transactions/types";

type GenerateStepsProps = {
  currentStep: number;
  setCurrentStep: (value: number) => void;
  selectedType: string;
  setSelectedType: (value: string) => void;
  selectedPlan: string;
  setSelectedPlan: (value: string) => void;
  selectedProperty: string;
  setSelectedProperty: (value: string) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  stepControl: number;
  setStepControl: (val: number) => void;
  form: UseFormReturn<TransactionInput>;
  handleBackClick: () => void;
  handleContinueClick: () => void;
  onClose: () => void;
};

const breadcrumbItems = [
  { key: "step_1", label: "Nuevo trámite RPP", stepIndex: 1 },
  { key: "step_2", label: "Tipo de trámite", stepIndex: 2 },
  { key: "step_3", label: "Datos de trámite", stepIndex: 3 },
  { key: "step_4", label: "Confirmar datos", stepIndex: 4 },
  { key: "step_5", label: "Pago", stepIndex: 5 },
];

const STATE_LOCALITIES: Record<string, { label: string; value: string }[]> = {
  AREA_METROPOLITANA: [
    { label: "Naucalpan", value: "NAUCALPAN" },
    { label: "Tlalnepantla", value: "TLALNEPANTLA" },
    { label: "Ecatepec", value: "ECATEPEC" },
    { label: "Nezahualcóyotl", value: "NEZAHUALCOYOTL" },
    { label: "Atizapán de Zaragoza", value: "ATIZAPAN" },
    { label: "Cuautitlán Izcalli", value: "CUAUTITLAN_IZCALLI" },
  ],
  CDMX: [
    { label: "Álvaro Obregón", value: "ALVARO_OBREGON" },
    { label: "Azcapotzalco", value: "AZCAPOTZALCO" },
    { label: "Benito Juárez", value: "BENITO_JUAREZ" },
    { label: "Coyoacán", value: "COYOACAN" },
    { label: "Cuajimalpa de Morelos", value: "CUAJIMALPA" },
    { label: "Cuauhtémoc", value: "CUAUHTEMOC" },
    { label: "Gustavo A. Madero", value: "GUSTAVO_A_MADERO" },
    { label: "Iztacalco", value: "IZTACALCO" },
    { label: "Iztapalapa", value: "IZTAPALAPA" },
    { label: "La Magdalena Contreras", value: "MAGDALENA_CONTRERAS" },
    { label: "Miguel Hidalgo", value: "MIGUEL_HIDALGO" },
    { label: "Milpa Alta", value: "MILPA_ALTA" },
    { label: "Tláhuac", value: "TLAHUAC" },
    { label: "Tlalpan", value: "TLALPAN" },
    { label: "Venustiano Carranza", value: "VENUSTIANO_CARRANZA" },
    { label: "Xochimilco", value: "XOCHIMILCO" },
  ],
  GDL: [
    { label: "Guadalajara", value: "GUADALAJARA" },
    { label: "Zapopan", value: "ZAPOPAN" },
    { label: "San Pedro Tlaquepaque", value: "TLAQUEPAQUE" },
    { label: "Tonalá", value: "TONALA" },
    { label: "Tlajomulco de Zúñiga", value: "TLAJOMULCO" },
    { label: "El Salto", value: "EL_SALTO" },
  ],
  TOLUCA: [
    { label: "Toluca", value: "TOLUCA" },
    { label: "Metepec", value: "METEPEC" },
    { label: "Lerma", value: "LERMA" },
    { label: "Zinacantepec", value: "ZINACANTEPEC" },
    { label: "San Mateo Atenco", value: "SAN_MATEO_ATENCO" },
  ],
  MERIDA: [
    { label: "Mérida", value: "MERIDA" },
    { label: "Progreso", value: "PROGRESO" },
    { label: "Umán", value: "UMAN" },
    { label: "Kanasín", value: "KANASIN" },
    { label: "Conkal", value: "CONKAL" },
  ],
  EDO_MEX: [
    { label: "Toluca", value: "TOLUCA" },
    { label: "Ecatepec", value: "ECATEPEC" },
    { label: "Naucalpan", value: "NAUCALPAN" },
    { label: "Nezahualcóyotl", value: "NEZAHUALCOYOTL" },
    { label: "Tlalnepantla", value: "TLALNEPANTLA" },
    { label: "Atizapán de Zaragoza", value: "ATIZAPAN" },
    { label: "Chimalhuacán", value: "CHIMALHUACAN" },
    { label: "Cuautitlán Izcalli", value: "CUAUTITLAN_IZCALLI" },
    { label: "Tultitlán", value: "TULTITLAN" },
  ],
  PUEBLA: [
    { label: "Puebla", value: "PUEBLA" },
    { label: "San Andrés Cholula", value: "SAN_ANDRES_CHOLULA" },
    { label: "San Pedro Cholula", value: "SAN_PEDRO_CHOLULA" },
    { label: "Atlixco", value: "ATLIXCO" },
    { label: "Tehuacán", value: "TEHUACAN" },
    { label: "Cuautlancingo", value: "CUAUTLANCINGO" },
  ],
  QUERETARO: [
    { label: "Santiago de Querétaro", value: "SANTIAGO_QUERETARO" },
    { label: "San Juan del Río", value: "SAN_JUAN_DEL_RIO" },
    { label: "El Marqués", value: "EL_MARQUES" },
    { label: "Corregidora", value: "CORREGIDORA" },
    { label: "Tequisquiapan", value: "TEQUISQUIAPAN" },
  ],
};

const ESTADO_OPTIONS = [
  { label: "ÁREA METROPOLITANA", value: "AREA_METROPOLITANA" },
  { label: "CDMX", value: "CDMX" },
  { label: "GDL", value: "GDL" },
  { label: "TOLUCA", value: "TOLUCA" },
  { label: "MÉRIDA", value: "MERIDA" },
  { label: "EDO. MEX", value: "EDO_MEX" },
  { label: "PUEBLA", value: "PUEBLA" },
  { label: "QUERÉTARO", value: "QUERETARO" },
];

export const getStepsTramites = ({
  currentStep,
  setCurrentStep,
  setStepControl,
  form,
  handleBackClick,
  handleContinueClick,
  onClose,
}: GenerateStepsProps): Step[] => {
  const [typeTramite, setTypeTramite] = useState("");
  const [modalFolio, setModalFolio] = useState(false);
  const [tramiteError, setTramiteError] = useState(false);

  const selectedEstado = form.watch("estado" as any) as string | undefined;
  const localidadOptions = selectedEstado
    ? STATE_LOCALITIES[selectedEstado] ?? []
    : [];

  useEffect(() => {
    form.setValue("localidad" as any, "" as any);
  }, [selectedEstado]);

  const currentTramite = cardsTramites.find((card) => card.id === typeTramite);
  const requiredTramiteFields = currentTramite
    ? getRequiredFieldNames(currentTramite.form)
    : [];

  const blueContinueClass = "bg-light-blue4 w-fit text-light-neutral9";

  // Marca los campos como `touched` y dispara la validación de RHF.
  // Esto fuerza que `OrForm` pinte de rojo los inputs faltantes/inválidos,
  // ya que su render condiciona `hasError = !!error && !!touched`.
  const validateAndAdvance = async (fields: string[]) => {
    fields.forEach((name) => {
      form.setValue(name as any, form.getValues(name as any), {
        shouldTouch: true,
        shouldValidate: false,
      });
    });
    const ok = await form.trigger(fields as any);
    if (ok) handleContinueClick();
  };

  const handleConfirmClose = () => {
    setModalFolio(false);
  };

  const handleOtherTramite = () => {
    setModalFolio(false);
    handleBackClick();
  };

  const handleCancelClose = () => {
    setModalFolio(false);
  };

  return [
    {
      id: "step_2",
      header: (
        <div className="flex flex-col justify-between w-full">
          <Breadcrumbs
            separator={
              <Icon icon="lucide:chevron-right" className="text-gray-400" />
            }
            itemClasses={{
              item: ["text-gray-500", "hover:text-gray-700"],
              separator: "px-2",
              base: ["font-medium"],
            }}
            className="cursor-pointer"
          >
            {breadcrumbItems.map(({ key, label, stepIndex }) => {
              return (
                <BreadcrumbItem
                  key={key}
                  isCurrent={currentStep === stepIndex}
                  onClick={() => {
                    if (stepIndex <= currentStep) {
                      setCurrentStep(stepIndex);
                      setStepControl(stepIndex);
                    }
                  }}
                >
                  <AtTypographic
                    level="p"
                    {...(currentStep === stepIndex ? { color: "blue1" } : {})}
                  >
                    {label}
                  </AtTypographic>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumbs>

          <Divider className="my-2" />
        </div>
      ),
      body: (
        <>
          <div>
            <AtTypographic level="p" color="neutral1">
              Selecciona tu ciudad
            </AtTypographic>
            <AtTypographic level="span" color="neutral4">
              Selecciona tu estado y ciudad para conocer los trámites
              disponibles
            </AtTypographic>
          </div>

          <div className="mt-5 w-full">
            <OrForm
              form={form}
              inputs={[
                [
                  {
                    type: "select",
                    name: "estado",
                    variant: "bordered",
                    placeholde: "Selecciona tu estado",
                    rules: { required: "Selecciona tu estado" },
                    labeled: {
                      required: true,
                      label: {
                        title: "Selecciona tu estado",
                        color: "neutral1",
                      },
                    },
                    options: ESTADO_OPTIONS,
                  },
                  {
                    type: "select",
                    name: "localidad",
                    placeholde: selectedEstado
                      ? "Selecciona tu localidad"
                      : "Primero selecciona un estado",
                    variant: "bordered",
                    rules: { required: "Selecciona tu localidad" },
                    isDisabled: !selectedEstado,
                    labeled: {
                      required: true,
                      label: {
                        title: "Selecciona tu localidad",
                        color: "neutral1",
                      },
                    },
                    options: localidadOptions,
                  },
                ],
              ]}
            />
          </div>
        </>
      ),
      footer: (
        <>
          <AtButton
            variant="ghost"
            onPress={handleBackClick}
            className="bg-light-neutral9 w-fit text-light-blue1"
          >
            Atrás
          </AtButton>
          <AtButton
            variant="solid"
            onPress={() => validateAndAdvance(["estado", "localidad"])}
            className={blueContinueClass}
          >
            Confirmar
          </AtButton>
        </>
      ),
    },
    {
      id: "step_3",
      header: (
        <div className="flex flex-col justify-between w-full">
          <Breadcrumbs
            separator={
              <Icon icon="lucide:chevron-right" className="text-gray-400" />
            }
            itemClasses={{
              item: ["text-gray-500", "hover:text-gray-700"],
              separator: "px-2",
              base: ["text-light-blue1", "font-medium"],
            }}
            className="cursor-pointer"
          >
            {breadcrumbItems.map(({ key, label, stepIndex }) => {
              return (
                <BreadcrumbItem
                  key={key}
                  isCurrent={currentStep === stepIndex}
                  onClick={() => {
                    if (stepIndex <= currentStep) {
                      setCurrentStep(stepIndex);
                      setStepControl(stepIndex);
                    }
                  }}
                >
                  <AtTypographic
                    level="p"
                    {...(currentStep === stepIndex ? { color: "blue1" } : {})}
                  >
                    {label}
                  </AtTypographic>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumbs>

          <Divider className="my-2" />
        </div>
      ),
      body: (
        <>
          <div>
            <AtTypographic level="p" color="neutral1">
              Tipo de trámite
            </AtTypographic>
            <AtTypographic level="span" color="neutral4">
              seleccione el trámite que desea trabajar
            </AtTypographic>
          </div>
          <div className="gap-4 grid grid-cols-3 mt-8">
            {cardsTramites.map((card) => (
              <SelectableTextCard
                key={card.id}
                id={card.id}
                subTitle={card.subTitle}
                title={card.title}
                price={card.price}
                description={card.description}
                isSelected={typeTramite === card.id}
                onSelect={(id) => {
                  setTypeTramite(id);
                  setTramiteError(false);
                }}
              />
            ))}
          </div>
          {tramiteError && (
            <AtTypographic level="span" className="text-light-fbRed2">
              Debes seleccionar un tipo de trámite para continuar
            </AtTypographic>
          )}
        </>
      ),
      footer: (
        <>
          <AtButton
            variant="ghost"
            onPress={handleBackClick}
            className="bg-light-neutral9 w-fit text-light-blue1"
          >
            Regresar
          </AtButton>
          <AtButton
            variant="solid"
            onPress={() => {
              if (!typeTramite) {
                setTramiteError(true);
                return;
              }
              handleContinueClick();
            }}
            className="bg-light-blue4 w-fit text-light-neutral9"
          >
            Continuar
          </AtButton>
        </>
      ),
    },
    {
      id: "step_4",
      header: (
        <div className="flex flex-col justify-between w-full">
          <Breadcrumbs
            separator={
              <Icon icon="lucide:chevron-right" className="text-gray-400" />
            }
            itemClasses={{
              item: ["text-gray-500", "hover:text-gray-700"],
              separator: "px-2",
              base: ["text-light-blue1", "font-medium"],
            }}
            className="cursor-pointer"
          >
            {breadcrumbItems.map(({ key, label, stepIndex }) => {
              return (
                <BreadcrumbItem
                  key={key}
                  isCurrent={currentStep === stepIndex}
                  onClick={() => {
                    if (stepIndex <= currentStep) {
                      setCurrentStep(stepIndex);
                      setStepControl(stepIndex);
                    }
                  }}
                >
                  <AtTypographic
                    level="p"
                    {...(currentStep === stepIndex ? { color: "blue1" } : {})}
                  >
                    {label}
                  </AtTypographic>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumbs>

          <Divider className="my-2" />
        </div>
      ),
      body: (
        <div className="w-full">
          {cardsTramites.map((card, key) => {
            if (typeTramite === card.id) {
              return (
                <div key={`card-tramites-${key}`}>
                  {(card.id === "1" || card.id === "4" || card.id === "5") && (
                    <div
                      className={`mb-5 transition-all duration-300 ease-in-out transform bg-light-fbRed4 rounded-lg p-5`}
                    >
                      <div className="flex items-center gap-8">
                        <Icon
                          icon="material-symbols:gpp-maybe-outline-rounded"
                          width={24}
                          height={24}
                          className="text-light-fbRed2"
                        />

                        <div className="flex justify-between items-center gap-5">
                          <div className="w-1/2">
                            <AtTypographic level="span" color="neutral4">
                              Advertencia
                            </AtTypographic>
                            <AtTypographic level="p" className="text-MediumGray">
                              Si no cuentas con el folio real, deberás realizar
                              la búsqueda por nombre o por domicilio primero.
                              ¿Deseas cambiar de trámite?
                            </AtTypographic>
                          </div>

                          <div
                            onClick={() => setModalFolio(true)}
                            className="font-semibold text-light-blue1 text-xs hover:underline truncate cursor-pointer"
                          >
                            Desconozco el número del folio real
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div key={card.id} className="flex flex-col gap-5">
                    <AtTypographic level="h3" color="neutral4">
                      {card.title}
                    </AtTypographic>
                    <div className="flex justify-start items-start">
                      <div className="flex justify-start items-center gap-2 w-1/2">
                        <Icon
                          icon="material-symbols:paid-outline-rounded"
                          className="w-[19px] h-[19px]"
                        />
                        <div>
                          <AtTypographic level="span" color="neutral4">
                            Costo
                          </AtTypographic>
                          <AtTypographic level="p" color="neutral4">
                            {card.price}
                          </AtTypographic>
                        </div>
                      </div>
                      <div className="flex justify-start items-center gap-2 w-1/2">
                        <Icon
                          icon="material-symbols:nest-clock-farsight-analog-outline-rounded"
                          className="w-[19px] h-[19px]"
                        />
                        <div>
                          <AtTypographic level="span" color="neutral4">
                            Tiempo estimado
                          </AtTypographic>
                          <AtTypographic level="p" color="neutral4">
                            {card.subTitle}
                          </AtTypographic>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Divider className="my-7 text-light-blue7" />
                  <OrForm form={form} inputs={card.form} />

                  {card.id === "2" && (
                    <AtTypographic level="p" className="text-Orange1">
                      <strong>Nota</strong>: Es fundamental proporcionar la
                      dirección completa del inmueble, ya que cualquier omisión
                      o error en los datos (como letra, número, etc.) resultará
                      en una búsqueda negativa. Esto se debe a que, al no contar
                      con la dirección correcta, el RPP no generará información
                      adicional, salvo un documento que confirme la falta de
                      datos.
                      <br />
                      <br />
                      1. Se recomienda enviar la dirección tal como aparece en
                      las escrituras, ya que esta es la forma correcta en la que
                      se inscribió el inmueble.
                      <br />
                      <br />
                      2.Enviar una dirección obtenida de Google Maps dará lugar
                      a una búsqueda negativa, dado que faltarán datos
                      esenciales.
                      <br />
                      <br />
                      3.En ausencia de escrituras, también podemos utilizar la
                      dirección que aparece en la boleta predial.
                    </AtTypographic>
                  )}
                </div>
              );
            }
          })}
          <AtModal
            isOpen={modalFolio}
            onOpenChange={handleConfirmClose}
            backdrop="blur"
            className={`w-full max-w-[550px]`}
          >
            <ModalContent className="p-2 py-4">
              <ModalHeader className="flex flex-col gap-1">
                <AtTypographic level="h3">
                  No consigo el número del folio real
                </AtTypographic>
              </ModalHeader>
              <ModalBody className="flex justify-start items-start gap-4 px-6">
                <AtTypographic level="p" color="neutral4">
                  Para realizar la consulta de antecedentes es indispensable
                  contar con el folio real. En caso de no tenerlo, te
                  recomendamos realizar una búsqueda por nombre o por domicilio.
                  Sin embargo, si cuentas con una copia de tus escrituras,
                  puedes adjuntarla para que nuestro equipo verifique si se
                  encuentra el folio real dentro de esos documentos. Si lo
                  localizamos, te lo notificaremos y podrás decidir si continúas
                  con la consulta por Folio Real. En caso de que no podamos
                  identificarlo, o no aparezca, te sugeriremos iniciar una
                  búsqueda por nombre o domicilio.
                </AtTypographic>
              </ModalBody>
              <ModalFooter className="flex justify-end gap-2">
                <AtButton
                  variant="ghost"
                  color="sova"
                  onPress={handleCancelClose}
                  className="text-light-blue1"
                >
                  Continuar trámite
                </AtButton>
                <AtButton
                  variant="solid"
                  color="sova"
                  onPress={handleOtherTramite}
                >
                  Cambiar de trámite
                </AtButton>
              </ModalFooter>
            </ModalContent>
          </AtModal>
        </div>
      ),
      footer: (
        <>
          <AtButton
            variant="ghost"
            color="sova"
            onPress={handleOtherTramite}
            className="w-fit text-light-blue1"
          >
            Guardar como borrador
          </AtButton>
          <AtButton
            variant="solid"
            onPress={() => validateAndAdvance(requiredTramiteFields)}
            className={blueContinueClass}
          >
            Continuar
          </AtButton>
        </>
      ),
    },
    {
      id: "step_5",
      header: (
        <div className="flex flex-col justify-between w-full">
          <Breadcrumbs
            separator={
              <Icon icon="lucide:chevron-right" className="text-gray-400" />
            }
            itemClasses={{
              item: ["text-gray-500", "hover:text-gray-700"],
              separator: "px-2",
              base: ["text-light-blue1", "font-medium"],
            }}
            className="cursor-pointer"
          >
            {breadcrumbItems.map(({ key, label, stepIndex }) => {
              return (
                <BreadcrumbItem
                  key={key}
                  isCurrent={currentStep === stepIndex}
                  onClick={() => {
                    if (stepIndex <= currentStep) {
                      setCurrentStep(stepIndex);
                      setStepControl(stepIndex);
                    }
                  }}
                >
                  <AtTypographic
                    level="p"
                    {...(currentStep === stepIndex ? { color: "blue1" } : {})}
                  >
                    {label}
                  </AtTypographic>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumbs>

          <Divider className="my-2" />
        </div>
      ),
      body: (
        <>
          <div className="flex flex-col justify-start items-start gap-4">
            <AtButton
              variant="ghost"
              onClick={handleOtherTramite}
              className="font-semibold text-light-neutral4 text-sm"
            >
              <AtIcon
                library="iconify"
                name="material-symbols:arrow-back-ios-new-rounded"
                className="h-4 text-light-neutral5"
              />
              Volver a la edición
            </AtButton>

            <Card className="bg-neutral6Gray shadow-none px-3 py-4 w-full">
              <CardHeader>
                <AtTypographic level="h3" color="neutral4">
                  Confirmar datos del trámite
                </AtTypographic>
              </CardHeader>

              <CardBody className="gap-4 grid grid-cols-1 md:grid-cols-2">
                {cardsTramites
                  .find((card) => card.id === typeTramite)
                  ?.data?.map((el, key) => {
                    const isFile =
                      el.icon === "material-symbols:attach-file-rounded";
                    return (
                      <div className="flex gap-3" key={key}>
                        <AtIcon
                          library="iconify"
                          name={el.icon}
                          className="w-6 h-7 text-light-neutral2"
                        />
                        <div className="flex flex-col gap-1">
                          <AtTypographic level="h4" color="neutral4">
                            {el.title}
                          </AtTypographic>
                          {Array.isArray(el.value) ? (
                            <div className="flex flex-col space-y-1 font-medium text-light-neutral4 text-xs">
                              {el.value.map((item, i) => (
                                <div key={i}>{item}</div>
                              ))}
                            </div>
                          ) : isFile ? (
                            <div className="flex items-center gap-2">
                              <AtTypographic level="span" color="neutral4">
                                {el.value}
                              </AtTypographic>
                              <button
                                type="button"
                                aria-label="Ver documento"
                                className="flex justify-center items-center hover:bg-light-blue7/20 p-1 border border-light-blue1 rounded-md text-light-blue1 transition-colors"
                              >
                                <Icon
                                  icon="material-symbols:visibility-outline-rounded"
                                  width={14}
                                  height={14}
                                />
                              </button>
                            </div>
                          ) : (
                            <AtTypographic level="span" color="neutral4">
                              {el.value}
                            </AtTypographic>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </CardBody>
            </Card>
          </div>
        </>
      ),
      footer: (
        <>
          <AtButton
            variant="ghost"
            color="sova"
            onPress={handleOtherTramite}
            className="w-fit text-light-blue1"
          >
            Guardar como borrador
          </AtButton>
          <AtButton
            variant="solid"
            color="sova"
            onPress={handleContinueClick}
            className="w-fit"
          >
            Realizar pago
          </AtButton>
        </>
      ),
    },
    {
      id: "step_6",
      header: <></>,
      body: (
        <>
          <div>
            <AtTypographic level="h3" color="neutral4">
              Pago confirmado
            </AtTypographic>
            <AtTypographic level="p" color="neutral4">
              <AtTypographic level="p" color="neutral2">
                Gracias por tu solicitud. Tu trámite #0000 se está procesando.
              </AtTypographic>{" "}
              Puedes ver el estado del trámite en “Trámites RPP”
            </AtTypographic>
          </div>
        </>
      ),
      footer: (
        <>
          <AtButton
            variant="solid"
            color="sova"
            onPress={() => onClose()}
            className="w-fit"
          >
            Regresar a trámites
          </AtButton>
        </>
      ),
    },
  ];
};
