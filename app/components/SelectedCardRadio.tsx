import { Card, CardBody } from "@heroui/card";
import { Radio } from "@heroui/radio";
import React from "react";

interface SelectableCardRadioProps {
  id: string;
  title: string;
  titleColor?: string;
  description?: string;
  isSelected: boolean;
  onSelect?: (id: string) => void;
}

const SelectableCardRadio: React.FC<SelectableCardRadioProps> = ({
  id,
  title,
  titleColor = "text-gray-700",
  description,
  isSelected,
  onSelect,
}) => {
  return (
    <Card
      disableRipple
      className={`h-[60px] w-full max-w-[320px] flex items-center transition-all duration-200
        shadow-none border-2 
        ${
          isSelected
            ? "border-primary-500 bg-primary-50"
            : "border-default-200 bg-white"
        } 
       `}
    >
      <CardBody className="flex justify-center items-start gap-3 px-4">
        <div className="flex justify-center items-center gap-8">
          <Radio
            value={id}
            classNames={{
              base: "m-0 p-0",
            }}
            checked={isSelected}
            onChange={() => onSelect?.(id)}
          />
          <h3
            className={`text-sm font-medium cursor-default ${
              isSelected ? "text-primary-600" : "text-gray-500"
            }`}
          >
            {title}
          </h3>
        </div>
      </CardBody>
    </Card>
  );
};

export default SelectableCardRadio;
