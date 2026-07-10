import { Card, CardBody } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import React from "react";
import { AtDivider, AtTypographic } from "~/lib/atomic";

interface SelectablePolizasCardProps {
  id: string;
  title: string;
  price: string;
  percentege: string;
  description: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  tag?: string;
  loading?: boolean;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

const SelectableVariantCard: React.FC<SelectablePolizasCardProps> = ({
  id,
  title,
  price,
  percentege,
  description,
  isSelected,
  onSelect,
  loading,
  className,
  tag,
  disabled,
  children,
}) => {
  const handleClick = () => {
    if (disabled) return;
    onSelect(id);
  };

  return (
    <Card
      isPressable={!disabled}
      disableRipple
      className={`w-full shadow-none overflow-visible transition-all duration-200 border-2 ${className} ${
        isSelected ? "border-light-blue4" : "border-light-neutral5"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      onPress={handleClick}
      isDisabled={disabled}
    >
      <CardBody className="flex flex-col gap-1 px-4 py-6">
        <div className="flex flex-col justify-between items-start gap-1 w-full">
          <div className="flex items-center gap-4">
            <div>
              <AtTypographic
                level="h5"
                className={`text-normal ${
                  isSelected ? "text-light-blue4" : "text-light-neutral3"
                }`}
              >
                {title}
              </AtTypographic>
              <AtTypographic level="p" color="neutral1">
                {" "}
                {loading ? (
                  <Skeleton className="bg-textLight-neutral4 rounded-lg w-24 h-6" />
                ) : (
                  price
                )}
              </AtTypographic>
            </div>
          </div>
          {tag && (
            <div className="bg-light-fbOrage2 px-2 py-1 rounded-full font-semibold text-white text-xs">
              {tag}
            </div>
          )}
        </div>
        {children}
        <AtTypographic level="p" color="neutral2">
          {description}
        </AtTypographic>
        <AtDivider className="my-2" />
        <AtTypographic level="p" color="neutral5">
          {percentege}
        </AtTypographic>
      </CardBody>
    </Card>
  );
};

export default SelectableVariantCard;
