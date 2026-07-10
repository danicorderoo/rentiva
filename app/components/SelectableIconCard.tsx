import { Card, CardBody } from "@heroui/card";
import React from "react";
import { AtIcon } from "~/lib/atomic/atoms";
import { AtTypographic } from "~/lib/atomic";

export interface SelectableIconCardProps {
  id: string;
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  icon: string;
}

const SelectableIconCard: React.FC<SelectableIconCardProps> = ({
  id,
  title,
  description,
  isSelected,
  onSelect,
  icon,
}) => {
  const handleClick = () => {
    onSelect(id);
  };

  return (
    <Card
      isPressable
      disableRipple
      className={`w-full h-full min-h-[140px] shadow-none overflow-visible transition-all duration-200 border-2 ${
        isSelected ? "border-light-blue4" : "border-light-neutral5"
      }`}
      onPress={handleClick}
    >
      <CardBody className="flex flex-col justify-start items-start gap-2 px-4 py-6">
        <div className="flex justify-start items-center gap-4 w-full">
          <AtIcon
            library="iconify"
            name={icon}
            color={isSelected ? "blue4" : "neutral5"}
            colorSource="text-color"
            className={`text-2xl ${
              isSelected ? "text-light-blue4" : "text-light-neutral5"
            }`}
          />
          <AtTypographic
            level="h6"
            className={`${
              isSelected ? "text-light-neutral2" : "text-light-neutral5"
            }`}
          >
            {title}
          </AtTypographic>
        </div>
        <div className="flex justify-start items-start gap-4 w-full">
          <AtTypographic level="p" color="neutral5" className="text-left">
            {description}
          </AtTypographic>
        </div>
      </CardBody>
    </Card>
  );
};

export default SelectableIconCard;
