import { SelectableIconCard } from "~/components";
import { AtTypographic } from "~/lib/atomic";
import { SelectableIconCardData } from "~/pages/operations/utils";
import { enumProspectType, useProspectStore } from "~/store/ProspectStore";
import { OwnerEntityEnum } from "~/api/property/types";

interface StepBodyOwnerTypeProps {
  cards: SelectableIconCardData[];
}

const StepBodyOwnerType: React.FC<StepBodyOwnerTypeProps> = ({ cards }) => {
  const { data, setProspectType } = useProspectStore();

  const handleSelectOwnerType = (cardId: string) => {
    if (cardId === OwnerEntityEnum.CLIENT) {
      setProspectType(enumProspectType.FISIC);
    } else if (cardId === OwnerEntityEnum.COMPANY) {
      setProspectType(enumProspectType.MORAL);
    }
  };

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
            isSelected={
              (card.id === OwnerEntityEnum.CLIENT &&
                data.prospectType === enumProspectType.FISIC) ||
              (card.id === OwnerEntityEnum.COMPANY &&
                data.prospectType === enumProspectType.MORAL)
            }
            onSelect={() => handleSelectOwnerType(card.id)}
            icon={card.icon}
          />
        ))}
      </div>
    </>
  );
};

export default StepBodyOwnerType;
