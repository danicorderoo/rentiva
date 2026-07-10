import { Skeleton } from "@heroui/skeleton";
import { Tooltip } from "@heroui/tooltip";
import { useEffect, useRef, useState } from "react";
import { PropertyType } from "~/api/property/types";
import { SelectableVariantCard } from "~/components";
import { AtTypographic, OrForm } from "~/lib/atomic";
import { PlansEnum } from "~/pages/calculator/@types";
import { useCalculatorPage } from "~/pages/calculator/useCalculatorPage";
import { useTransactionStore } from "~/store/TransactionStore";
import { planDescriptionsMapping, planNameMapping } from "~/utils";
import { moneyRules } from "~/utils/validation";

interface StepBodyPolicyProps {
  onValidationTrigger?: () => void;
}

const StepBodyPolicy: React.FC<StepBodyPolicyProps> = ({
  onValidationTrigger,
}) => {
  const { data, setData } = useTransactionStore();
  const {
    calculateAnnualPercentage,
    cotizationData,
    productsData,
    form: formCotization,
    loadingCalculate,
    selectedCard,
    handleCardSelect: originalHandleCardSelect,
  } = useCalculatorPage();

  const rentAmount = formCotization.watch("rentAmount");
  const [policyError, setPolicyError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  // Evita que el primer render (montaje) pise el monto que viene del store
  const syncedOnceRef = useRef(false);
  // Evita rehidratar la tarjeta seleccionada más de una vez
  const cardHydratedRef = useRef(false);

  // Wrapper para handleCardSelect que también actualiza el store
  const handleCardSelect = (cardId: string) => {
    originalHandleCardSelect(cardId);

    // Buscar el ID del producto correspondiente al plan seleccionado
    const selectedProduct = productsData?.getRgpProducts?.find(
      (product) => product.cotizador === cardId,
    );

    // Actualizar el store con el ID del producto
    if (selectedProduct) {
      setData((prevData) => ({
        ...prevData,
        rental: {
          ...prevData.rental,
          policyProductId: selectedProduct.id,
        },
      }));
      // Limpiar el error cuando se selecciona una póliza válida
      setPolicyError(null);
    }
  };

  // Función para activar validación desde afuera
  const triggerValidation = () => {
    setHasInteracted(true);
    // Forzar validación del formulario y marcar como touched
    formCotization.trigger("rentAmount");
    // Marcar explícitamente como touched
    const currentValue = formCotization.getValues("rentAmount");
    formCotization.setValue("rentAmount", currentValue, {
      shouldTouch: true,
      shouldValidate: true,
    });

    // También activar la validación de la póliza
    if (selectedCard == null || selectedCard === "") {
      setPolicyError("Debe seleccionar una póliza para continuar");
    }
  };

  // Exponer la función de validación al componente padre
  useEffect(() => {
    // Asignar la función al callback del padre (siempre, no solo si onValidationTrigger existe)
    (window as any).triggerPolicyValidation = triggerValidation;

    // Exponer función para obtener el plan seleccionado
    (window as any).getSelectedPlan = () => selectedCard;
  }, [triggerValidation, selectedCard]);

  // Hidratar el monto desde el store al montar: al volver de un paso posterior
  // o reabrir el modal con datos previos, el formulario es nuevo y queda vacío;
  // restauramos el valor para que UI, store y validación coincidan.
  useEffect(() => {
    const storeAmount = useTransactionStore.getState().data.rental.amount;
    if (storeAmount != null) {
      formCotization.setValue("rentAmount", storeAmount);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Validación en tiempo real del monto
  useEffect(() => {
    // Solo validar si el usuario ha interactuado con el campo
    if (rentAmount !== undefined && rentAmount !== null) {
      // Activar la validación nativa del formulario
      formCotization.trigger("rentAmount");
    }
  }, [rentAmount, formCotization]);

  // Marcar como touched cuando el valor cambie (simulando interacción del usuario)
  useEffect(() => {
    if (rentAmount !== undefined) {
      const currentValue = formCotization.getValues("rentAmount");
      if (currentValue !== undefined) {
        formCotization.setValue("rentAmount", currentValue, {
          shouldTouch: true,
          shouldValidate: true,
        });
      }
    }
  }, [rentAmount, formCotization]);

  // Sincronizar el monto del formulario con el store.
  // Se salta la primera ejecución (montaje) para no pisar el valor que pueda
  // venir del store (hidratación al volver de otro paso o reabrir el modal).
  useEffect(() => {
    if (!syncedOnceRef.current) {
      syncedOnceRef.current = true;
      return;
    }

    // Campo vacío -> limpiar también el store, para que la validación de
    // "Continuar" siempre exija un monto real y no quede un valor colgado.
    if (rentAmount == null || rentAmount === "" || Number.isNaN(rentAmount)) {
      setData((prevData) => ({
        ...prevData,
        rental: { ...prevData.rental, amount: undefined },
      }));
      return;
    }

    setData((prevData) => ({
      ...prevData,
      rental: { ...prevData.rental, amount: rentAmount },
    }));

    // Monto fuera del rango permitido -> invalidar la póliza seleccionada
    if (rentAmount > 100000 || rentAmount < 5000) {
      setData((prevData) => ({
        ...prevData,
        rental: { ...prevData.rental, policyProductId: null },
      }));
    }
  }, [rentAmount, setData]);

  // Validar selección de póliza en tiempo real
  useEffect(() => {
    if (hasInteracted) {
      if (selectedCard == null || selectedCard === "") {
        setPolicyError("Debe seleccionar una póliza para continuar");
      } else {
        setPolicyError(null);
      }
    }
  }, [selectedCard, hasInteracted]);

  useEffect(() => {
    if (data.property.PropertyType !== PropertyType.HOME) {
      setData((prevData) => ({
        ...prevData,
        rental: {
          ...prevData.rental,
          policyProductId: null,
        },
      }));
    }
  }, []);

  // Hidratar la póliza seleccionada desde el store cuando los productos carguen,
  // para que al volver de otro paso la tarjeta vuelva a verse seleccionada.
  useEffect(() => {
    if (cardHydratedRef.current) return;

    const storeProductId =
      useTransactionStore.getState().data.rental.policyProductId;
    if (!storeProductId) {
      cardHydratedRef.current = true;
      return;
    }

    const products = productsData?.getRgpProducts;
    if (!products) return; // esperar a que los productos terminen de cargar

    const product = products.find((p) => p.id === storeProductId);
    if (product?.cotizador) {
      originalHandleCardSelect(product.cotizador);
    }
    cardHydratedRef.current = true;
  }, [productsData, originalHandleCardSelect]);

  // Mantener policyProductId del store siempre derivado de la tarjeta visible.
  // Evita que el plan "se vea" seleccionado pero la validación lo lea vacío
  // (clic antes de que carguen los productos, o tarjeta rehidratada al volver).
  useEffect(() => {
    if (!selectedCard) return;
    // Si el monto está fuera de rango, la póliza debe quedar invalidada
    // (lo maneja el effect del monto); no re-sincronizar en ese caso.
    if (rentAmount == null || rentAmount < 5000 || rentAmount > 100000) return;

    const product = productsData?.getRgpProducts?.find(
      (p) => p.cotizador === selectedCard,
    );
    if (product && product.id !== data.rental.policyProductId) {
      setData((prevData) => ({
        ...prevData,
        rental: { ...prevData.rental, policyProductId: product.id },
      }));
    }
  }, [
    selectedCard,
    rentAmount,
    productsData,
    data.rental.policyProductId,
    setData,
  ]);

  return (
    <div>
      <div>
        <AtTypographic level="p" color="neutral1">
          Póliza Rentiva
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Coloca el monto de la renta y la póliza deseada
        </AtTypographic>
      </div>
      <div className="mt-8 w-full">
        <OrForm
          form={formCotization}
          inputs={[
            {
              type: "number",
              numberType: "float",
              name: "rentAmount",
              variant: "bordered",
              startContent: (
                <div className="flex items-center pointer-events-none">
                  <AtTypographic
                    level="span"
                    className="text-default-400 text-small"
                  >
                    $
                  </AtTypographic>
                </div>
              ),
              placeholder: "000,00",
              labeled: {
                label: {
                  title: "Renta",
                },
                required: true,
              },

              rules: moneyRules(),
            },
          ]}
          onSubmit={() => {}}
        />
      </div>
      <div className="gap-4 grid grid-cols-3">
        {cotizationData?.plansData?.map((product) => {
          const price = product.conIVA ?? 0;
          const percentage = calculateAnnualPercentage(product.conIVA);
          const planName = planNameMapping[product.plan] || product.plan;
          const planDescription = planDescriptionsMapping[product.plan];

          const isBlack = product.plan === PlansEnum.BLACK;
          const isBlackDisabled =
            isBlack &&
            (data.property.PropertyType !== PropertyType.HOME ||
              rentAmount < 5000 ||
              rentAmount > 100000);

          return (
            <SelectableVariantCard
              key={product.plan}
              id={product.plan}
              title={planName}
              tag={isBlack ? "Recomendado" : ""}
              children={
                isBlack ? (
                  <div className="flex flex-col gap-1 mb-4">
                    <Tooltip
                      placement="right-start"
                      content="En conjunto con la afianzadora Fidenza Fianzas"
                    >
                      <img
                        className="w-[51px] h-[30px] object-contain cursor-pointer"
                        src="/images/logo-fidenza.svg"
                      />
                    </Tooltip>
                    {isBlackDisabled && (
                      <AtTypographic level="p" className="text-light-fbRed2">
                        Disponible para rentas entre $5,000 y $100,000
                      </AtTypographic>
                    )}
                  </div>
                ) : (
                  ""
                )
              }
              price={`$${price.toLocaleString()}`}
              percentege={`Equivale al ${percentage}% de la renta anual.`}
              isSelected={selectedCard === product.plan}
              onSelect={handleCardSelect}
              loading={loadingCalculate}
              description={planDescription}
              disabled={isBlackDisabled}
            />
          );
        })}

        {!cotizationData && (
          <>
            <Skeleton className="bg-light-neutral9 rounded-lg w-full min-h-[150px]" />
            <Skeleton className="bg-light-neutral9 rounded-lg w-full min-h-[150px]" />
            <Skeleton className="bg-light-neutral9 rounded-lg w-full min-h-[150px]" />
          </>
        )}
      </div>

      {/* Mensaje de error para selección de póliza */}

      <div className="h-[20px]">
        {policyError && (
          <AtTypographic level="span" className="text-light-fbRed2">
            {policyError}
          </AtTypographic>
        )}
      </div>
    </div>
  );
};

export default StepBodyPolicy;
