import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import React from "react";
import { AtChip } from "~/lib/atomic/atoms";

interface SelectableCardProps {
  key?: string;
  id: string;
  title: string;
  children?: React.ReactNode;
  titleColor?: string;
  price: string;
  description: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  tag?: string;
}

const SelectableCard: React.FC<SelectableCardProps> = React.memo(
  ({
    key,
    id,
    title,
    children,
    price,
    description,
    isSelected,
    onSelect,
    loading,
    className,
    tag,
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
          className={`flex flex-col items-start p-4 ${
            !disabled && "cursor-pointer"
          }`}
          onClick={handleClick}
        >
          <div className="flex flex-1 justify-between w-full">
            <h3
              className={`text-base font-bold ${
                isSelected ? "text-light-blue3" : "text-light-neutral1"
              }`}
            >
              {title}
            </h3>
            {tag && (
              <AtChip variant="solid" color="fbOrage2">
                {tag}
              </AtChip>
            )}
          </div>
          {children && children}

          <p
            className={`text-[22px] font-bold mt-2 mb-1 leading-[26px] ${
              isSelected ? "text-light-neutral1" : "text-light-neutral1"
            }`}
          >
            {loading ? (
              <Skeleton className="bg-textLight-neutral4 rounded-lg w-24 h-[26px]" />
            ) : (
              price
            )}
          </p>
          <p
            className={`text-light-neutral2 text-center text-sm leading-[20px] ${
              isSelected ? "text-light-neutral4" : "text-light-neutral4"
            }`}
          >
            {loading ? (
              <Skeleton className="bg-textLight-neutral4 rounded-lg w-40 h-[20px]" />
            ) : (
              description
            )}
          </p>
        </CardBody>
      </Card>
    );
  },
);

export default SelectableCard;

SelectableCard.displayName = "SelectableCard";
