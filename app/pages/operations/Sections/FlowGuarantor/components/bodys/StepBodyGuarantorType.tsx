import React from "react";
import { SelectableIconCard } from "~/components";
import { AtTypographic } from "~/lib/atomic";
import { SelectableIconCardData } from "../../@types";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { OwnerEntityEnum } from "~/api/property/types";

interface StepBodyGuarantorTypeProps {
  cards: SelectableIconCardData[];
}

const StepBodyGuarantorType: React.FC<StepBodyGuarantorTypeProps> = ({
  cards,
}) => {
  const { data, setGuarantorType } = useGuarantorStore();

  const handleSelectGuarantorType = (cardId: string) => {
    if (cardId === OwnerEntityEnum.CLIENT) {
      setGuarantorType("FISIC");
    } else if (cardId === OwnerEntityEnum.COMPANY) {
      setGuarantorType("MORAL");
    }
  };

  return (
    <>
      <div>
        <AtTypographic level="p" color="neutral1">
          Tipo de garante
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Selecciona el tipo de garante que deseas agregar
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
                data.guarantorType === "FISIC") ||
              (card.id === OwnerEntityEnum.COMPANY &&
                data.guarantorType === "MORAL")
            }
            onSelect={() => handleSelectGuarantorType(card.id)}
            icon={card.icon}
          />
        ))}
      </div>
    </>
  );
};

export default StepBodyGuarantorType;
