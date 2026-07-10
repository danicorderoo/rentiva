import { SelectableIconCard } from "~/components";
import { AtTypographic } from "~/lib/atomic";
import { SelectableIconCardData } from "~/pages/operations/utils";
import { useTransactionStore } from "~/store/TransactionStore";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";

interface StepBodyOwnerTypeProps {
  cards: SelectableIconCardData[];
}

const StepBodyOwnerType: React.FC<StepBodyOwnerTypeProps> = ({ cards }) => {
  const { data, setData } = useTransactionStore();

  return (
    <>
      <div>
        <AtTypographic level="p" color="neutral1">
          Datos del propietario
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Selecciona el tipo de propietario
        </AtTypographic>
      </div>

      <div className="gap-4 grid grid-cols-2 mt-8">
        {cards.map((card) => (
          <SelectableIconCard
            key={card.id}
            id={card.id}
            title={card.title}
            description={card.description}
            isSelected={data?.owner?.ownerType === card.id}
            onSelect={() =>
              setData((prev) => ({
                ...prev,
                owner: { ...prev.owner, ownerType: card.id as OwnerEntityEnum },
              }))
            }
            icon={card.icon}
          />
        ))}
      </div>
    </>
  );
};

export default StepBodyOwnerType;
