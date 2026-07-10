import React from "react";
import { SelectableIconCard } from "~/components";
import { AtTypographic } from "~/lib/atomic";
import { SelectableIconCardData } from "../../@types";
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import { OwnerEntityEnum } from "~/api/property/types";

interface StepBodyJointObligorTypeProps {
  cards: SelectableIconCardData[];
}

const StepBodyJointObligorType: React.FC<StepBodyJointObligorTypeProps> = ({
  cards,
}) => {
  const { data, setJointObligorType } = useJointObligorStore();

  const handleSelectJointObligorType = (cardId: string) => {
    if (cardId === OwnerEntityEnum.CLIENT) {
      setJointObligorType(enumJointObligorType.FISIC);
    } else if (cardId === OwnerEntityEnum.COMPANY) {
      setJointObligorType(enumJointObligorType.MORAL);
    }
  };

  return (
    <>
      <div>
        <AtTypographic level="p" color="neutral1">
          Tipo de obligado solidario
        </AtTypographic>
        <AtTypographic level="span" color="neutral4">
          Selecciona el tipo de obligado solidario que deseas agregar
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
                data.jointObligorType === enumJointObligorType.FISIC) ||
              (card.id === OwnerEntityEnum.COMPANY &&
                data.jointObligorType === enumJointObligorType.MORAL)
            }
            onSelect={() => handleSelectJointObligorType(card.id)}
            icon={card.icon}
          />
        ))}
      </div>
    </>
  );
};

export default StepBodyJointObligorType;
