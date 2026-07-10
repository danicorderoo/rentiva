import { Card, CardBody } from "@heroui/card";
import React from "react";
import { AtTypographic } from "~/lib/atomic";

export interface SelectableTextCardProps {
  id: string;
  title: string;
  subTitle: string;
  price: string;
  description: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const SelectableTextCard: React.FC<SelectableTextCardProps> = ({
  id,
  price,
  title,
  subTitle,
  description,
  isSelected,
  onSelect,
}) => {
  const handleClick = () => {
    onSelect(id);
  };

  return (
    <Card
      isPressable
      disableRipple
      className={`w-full shadow-none overflow-visible transition-all duration-200 border-2 ${
        isSelected ? "border-light-blue4" : "border-light-neutral5"
      }`}
      onPress={handleClick}
    >
      <CardBody className="flex flex-col gap-2 px-4 py-6">
        <div className="flex justify-between items-start w-full">
          <div className="flex items-center gap-4">
            <div>
              <AtTypographic
                level="p"
                className={`${
                  isSelected ? "text-light-blue3" : "text-light-neutral4"
                }`}
              >
                {price}
              </AtTypographic>
              <AtTypographic
                level="h3"
                className={`${
                  isSelected ? "text-light-neutral1" : "text-light-neutral3"
                }`}
              >
                {title}
              </AtTypographic>
            </div>
          </div>
        </div>
        <AtTypographic level="span" color="neutral4">
          {subTitle}
        </AtTypographic>
        <AtTypographic level="p" color="neutral5" className="mt-2">
          {description}
        </AtTypographic>
      </CardBody>
    </Card>
  );
};

export default SelectableTextCard;
