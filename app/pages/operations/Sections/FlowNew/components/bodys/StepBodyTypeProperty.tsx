import { SelectableIconCard } from "~/components";
import { AtTypographic } from "~/lib/atomic";
import { SelectableIconCardData } from "~/pages/operations/utils";
import { useTransactionStore } from "~/store/TransactionStore";

interface StepBodyTypePropertyProps {
  cards: SelectableIconCardData[];
}

const StepBodyTypeProperty: React.FC<StepBodyTypePropertyProps> = ({
  cards,
}) => {
  const { data, setData } = useTransactionStore();

  return (
    <>
      <div>
        <AtTypographic level="p" color="neutral1">
          Tipo de inmueble
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Elige el tipo de inmueble
        </AtTypographic>
      </div>

      <div className="gap-4 grid grid-cols-2 mt-8">
        {cards.map((card) => (
          <SelectableIconCard
            key={card.id}
            id={card.id}
            title={card.title}
            description={card.description}
            isSelected={data?.property?.PropertyType === card.id}
            onSelect={() => {
              setData((prev) => {
                const newData = {
                  ...prev,
                  property: { ...prev.property, PropertyType: card.id },
                };

                return newData;
              });
            }}
            icon={card.icon}
          />
        ))}
      </div>
    </>
  );
};

export default StepBodyTypeProperty;
