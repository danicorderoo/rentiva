import { useCalculatorPage } from "~/pages/calculator/useCalculatorPage";
import { PlansEnum } from "../@types";
import { PropertyType } from "~/api/property/types";
import {
  AtButton,
  AtIcon,
  AtTypographic,
  OrForm,
  AtLoader,
  AtDivider,
} from "~/lib/atomic";
import {
  CardCheckSelect,
  ModalCustom,
  SelectableCard,
  CoverageTable,
} from "~/components";
import { planNameMapping } from "~/utils";

function Calculator() {
  const {
    calculateAnnualPercentage,
    cotizationData,
    form,
    handleCardSelect,
    handleSubmit,
    handleCotizacion,
    inputsForm,
    selectedCard,
    productsLoading,
    handleSaveCotizacion,
    handleConfirmSaveIncomplete,
    handleTogleModalPlans,
    handleTogleModalSaveIncomplete,
    modalPlans,
    modalSaveIncomplete,
    loadingCalculate,
    typeProperty,
    handleCardSelectAtlas,
    selectedCardAtlas,
    rentAmount,
    modalSendCotization,
    handleTogleModalSendCotization,
    nameCotization,
    ownerEmail,
    NewRentAmount,
    isRenewal,
    name,
    loadingCreateCotizations,
    validateCalculatorForm,
  } = useCalculatorPage();

  if (productsLoading) {
    return (
      <div className="flex justify-center items-center h-[90vh]">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10 mt-5">
      <div className="flex justify-between items-center w-full">
        <AtTypographic
          level="h1"
          color="neutral1"
        >
          Completa la información para calcular el monto de la póliza
        </AtTypographic>
        <AtButton
          onClick={handleCotizacion}
          size="lg"
          className="bg-light-blue4 rounded-lg text-light-neutral9 text-sm"
        >
          <AtIcon
            library="iconify"
            name="material-symbols:contract-outline-rounded"
            size={19}
            color="neutral9"
            colorSource="text-color"
          />
          Ver cotizaciones
        </AtButton>
      </div>
      <div className="flex justify-between gap-20">
        <div className="flex justify-between gap-10 bg-light-neutral9 p-10 rounded-lg w-full">
          <div className="flex flex-col flex-1 gap-6">
            <OrForm form={form} inputs={inputsForm as any} />
          </div>
          <AtDivider color="blue7" orientation="vertical" />
          <div className="flex flex-col items-center gap-4">
            <AtTypographic level="p" color="neutral3">
              Elige el tipo de póliza más adecuado para ti.
            </AtTypographic>
            <div
              className="text-light-blue4 hover:text-light-blue5 text-xs cursor-pointer"
              onClick={handleTogleModalPlans}
            >
              Compara nuestras pólizas
            </div>
            {cotizationData?.plansData?.map((product) => {
              const price = product.conIVA ?? 0;
              const percentage = calculateAnnualPercentage(product.conIVA);
              const planName = planNameMapping[product.plan] || product.plan;

              return (
                <SelectableCard
                  key={product.plan}
                  id={product.plan}
                  title={planName}
                  tag={product.plan === PlansEnum.BLACK ? "Recomendado" : ""}
                  children={
                    product.plan === PlansEnum.BLACK ? (
                      <div className="flex items-center gap-2">
                        <img
                          className="w-[51px] h-[30px] object-contain"
                          src="/images/logo-fidenza.svg"
                        />
                        <AtTypographic level="p" color="neutral3">
                          En conjunto con la afianzadora Fidenza Fianzas
                        </AtTypographic>
                      </div>
                    ) : (
                      ""
                    )
                  }
                  price={`$${price.toLocaleString()}`}
                  description={`Equivale al ${percentage}% de la renta anual.`}
                  isSelected={selectedCard === product.plan}
                  onSelect={handleCardSelect}
                  loading={loadingCalculate}
                  className="min-w-[477px]"
                  disabled={
                    (typeProperty !== PropertyType.HOME &&
                      product.plan === PlansEnum.BLACK) ||
                    (rentAmount > 100000 && product.plan === PlansEnum.BLACK)
                  }
                />
              );
            })}
            <CardCheckSelect
              id="seguros-atlas"
              isSelected={selectedCardAtlas === "seguros-atlas"}
              onSelect={handleCardSelectAtlas}
              title="Agregar seguro de daños físicos mayores"
              children={
                <>
                  <img
                    className="w-[51px] h-[30px] object-contain"
                    src="/images/logo-cumbre.svg"
                  />
                  <AtTypographic level="p" color="neutral1">
                    Próximamente
                  </AtTypographic>
                  {/* formato de card / futura implementacion */}
                  {/* <p className="font-semibold text-light-neutral1 text-sm">
                    Por solo $15,696 más al año
                  </p>
                  <span className="font-normal text-light-neutral3 text-xs">
                    Puedes agregarlo a cualquiera de los tres planes. El monto
                  </span>
                  <span className="font-normal text-light-neutral3 text-xs">
                    se calcula sobre la renta mensual
                  </span> */}
                </>
              }
            />
          </div>
        </div>
      </div>
      <div className="flex justify-end items-center gap-5 w-full">
        <AtButton
          color="blue1"
          variant="ghost"
          size="lg"
          className="bg-transparent rounded-lg text-light-blue1 hover:text-light-blue2 text-sm"
          onClick={handleSaveCotizacion}
        >
          Guardar cotización
        </AtButton>
        <AtButton
          color="blue1"
          variant="solid"
          size="lg"
          onClick={() => validateCalculatorForm(true)}
        >
          Enviar cotización
        </AtButton>
      </div>
      {/*Modal para comparar planes */}
      <ModalCustom
        isOpen={modalPlans}
        onClose={handleTogleModalPlans}
        heightClass="min-h-[688px]"
        widthClass="max-w-[1208px]"
        fullSteps={[
          {
            id: "1",
            header: (
              <AtTypographic level="span" color="neutral1">
                Tabla de coberturas - R Blue / R Silver / R Black
              </AtTypographic>
            ),
            body: <CoverageTable />,
          },
        ]}
      />
      {/*Modal para enviar cotización */}
      <ModalCustom
        isOpen={modalSendCotization}
        onClose={handleTogleModalSendCotization}
        heightClass="min-h-[600px]"
        widthClass="max-w-[540px]"
        fullSteps={[
          {
            id: "1",
            header: (
              <AtTypographic level="span" color="neutral1">
                Enviar cotización al propietario
              </AtTypographic>
            ),
            body: (
              <div className="flex flex-col gap-4">
                <AtTypographic level="span" color="neutral4">
                  Se enviará un correo al propietario con el resumen de la
                  cotización y se iniciará la evaluación del seguro con Fidenza.
                </AtTypographic>
                <div className="bg-light-neutral8 px-4 py-6 rounded-lg w-full">
                  <div className="flex justify-between mt-4">
                    <div className="w-1/2">
                      <AtTypographic level="p" color="neutral1">
                        Nombre de la cotización
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral2">
                        {nameCotization}
                      </AtTypographic>
                    </div>
                    <div className="w-1/2">
                      <AtTypographic level="p" color="neutral1">
                        Póliza
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral2">
                        {selectedCard.replace("_", " ")}
                      </AtTypographic>
                    </div>
                  </div>
                  <div className="flex justify-between mt-4">
                    <div className="w-1/2">
                      <AtTypographic level="p" color="neutral1">
                        Correo del propietario
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral2">
                        {ownerEmail}
                      </AtTypographic>
                    </div>
                    <div className="w-1/2">
                      <AtTypographic level="p" color="neutral1">
                        Propietario
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral2">
                        {name}
                      </AtTypographic>
                    </div>
                  </div>
                  <div className="flex justify-between mt-4">
                    <div>
                      <AtTypographic level="p" color="neutral1">
                        Monto estimado
                      </AtTypographic>
                      <AtTypographic level="span" color="neutral2">
                        {isRenewal
                          ? Number(NewRentAmount).toLocaleString("es-MX", {
                              style: "currency",
                              currency: "MXN",
                            })
                          : Number(rentAmount).toLocaleString("es-MX", {
                              style: "currency",
                              currency: "MXN",
                            })}
                      </AtTypographic>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <AtIcon
                    library="iconify"
                    name="material-symbols:gpp-maybe-outline-rounded"
                    color="fbYellow2"
                    colorSource="text-color"
                  />
                  <AtTypographic level="span" color="neutral2">
                    Importante: El seguro de rentas es otorgado y evaluado por
                    Aserta. No se activa de forma automática.
                  </AtTypographic>
                </div>
                <div className="flex flex-col gap-2 mt-2">
                  <ul className="space-y-2 text-light-neutral2 text-sm list-disc list-inside">
                    <li>
                      Se enviará un formulario al inquilino para que acepte los
                      términos y condiciones de Fidenza.
                    </li>
                    <li>
                      También deberá aceptar el aviso de privacidad de Fidenza y
                      de Aseguradora Insurgentes.
                    </li>
                    <li>
                      Fidenza podrá aprobar, solicitar obligado solidario o
                      rechazar el seguro.
                    </li>
                  </ul>
                </div>
                <div className="bg-light-neutral8 mt-2 px-4 py-2 rounded-lg w-full">
                  <AtTypographic level="span" color="neutral3">
                    La póliza jurídica puede contratarse aun si el seguro de
                    rentas es rechazado.
                  </AtTypographic>
                </div>
              </div>
            ),
            footer: (
              <div>
                <AtButton
                  color="blue1"
                  variant="ghost"
                  size="lg"
                  className="bg-transparent rounded-lg text-light-blue1 hover:text-light-blue2 text-sm"
                  onClick={handleTogleModalSendCotization}
                >
                  Cancelar
                </AtButton>
                <AtButton
                  color="blue4"
                  variant="solid"
                  size="sm"
                  onClick={handleSubmit}
                  isLoading={loadingCreateCotizations}
                >
                  Confirnar y enviar
                </AtButton>
              </div>
            ),
          },
        ]}
      />
      {/*Modal para guardar cotización incompleta */}
      <ModalCustom
        isOpen={modalSaveIncomplete}
        onClose={handleTogleModalSaveIncomplete}
        heightClass="min-h-[300px]"
        widthClass="max-w-[540px]"
        fullSteps={[
          {
            id: "1",
            header: (
              <AtTypographic level="span" color="neutral1">
                Guardar cotización incompleta
              </AtTypographic>
            ),
            body: (
              <div className="flex flex-col gap-4">
                <AtTypographic level="span" color="neutral2">
                  ¿Deseas guardar esta cotización para completarla más tarde?
                </AtTypographic>
                <div className="bg-light-neutral8 px-4 py-3 rounded-lg w-full">
                  <div className="flex items-start gap-2">
                    <AtIcon
                      library="iconify"
                      name="material-symbols:info-outline"
                      color="blue4"
                      colorSource="text-color"
                      size={20}
                    />
                    <AtTypographic level="span" color="neutral3">
                      La cotización se guardará con el estado "En transacción" y
                      podrás editarla desde la sección de cotizaciones.
                    </AtTypographic>
                  </div>
                </div>
              </div>
            ),
            footer: (
              <div>
                <AtButton
                  color="blue1"
                  variant="ghost"
                  size="lg"
                  className="bg-transparent rounded-lg text-light-blue1 hover:text-light-blue2 text-sm"
                  onClick={handleTogleModalSaveIncomplete}
                >
                  Cancelar
                </AtButton>
                <AtButton
                  color="blue4"
                  variant="solid"
                  size="sm"
                  onClick={handleConfirmSaveIncomplete}
                  isLoading={loadingCreateCotizations}
                >
                  Guardar cotización
                </AtButton>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}

export default Calculator;
