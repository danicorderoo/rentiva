import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import React from "react";
import { AtCheckBox, AtChip } from "~/lib/atomic/atoms";

interface CardCheckSelectProps {
  key?: string;
  id: string;
  title: string;
  children?: React.ReactNode;
  titleColor?: string;

  isSelected: boolean;
  onSelect: (id: string) => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

const CardCheckSelect: React.FC<CardCheckSelectProps> = React.memo(
  ({
    key,
    id,
    title,
    children,
    isSelected,
    onSelect,
    loading,
    className,
    disabled,
  }) => {
    const handleClick = () => {
      if (!disabled) {
        onSelect(id);
      }
    };

    return (
      <Card
        key={key}
        className={`${className} w-full shadow-none overflow-visible transition-all duration-200 border-1 ${
          isSelected ? " border-light-blue4" : "border-light-neutral4"
        }`}
        isDisabled={disabled}
      >
        <CardBody
          className={`flex flex-row items-start p-4 cursor-pointer`}
          onClick={handleClick}
        >
          <AtCheckBox isSelected={isSelected} onChange={handleClick} />
          <div className="flex flex-col flex-1 justify-start items-start w-full">
            <h3
              className={`text-base font-bold ${
                isSelected ? "text-light-blue3" : "text-light-neutral1"
              }`}
            >
              {title}
            </h3>
            {children && children}
          </div>
        </CardBody>
      </Card>
    );
  },
);

export default CardCheckSelect;

CardCheckSelect.displayName = "SelectableCard";
