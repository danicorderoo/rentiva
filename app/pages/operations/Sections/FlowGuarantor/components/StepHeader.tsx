import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { Icon } from "@iconify/react";
import React from "react";
import { useGuarantorPage } from "../hooks";
import { AtIcon } from "~/lib/atomic/atoms";

export interface BreadcrumbItemData {
  key: string | number;
  label: string;
  stepIndex: number;
}

interface StepHeaderProps {
  breadcrumbItems: BreadcrumbItemData[];
  onClose?: () => void;
}

export const StepHeader: React.FC<StepHeaderProps> = ({
  breadcrumbItems,
  onClose,
}) => {
  const { onCloseCreateGuarantor } = useGuarantorPage();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      onCloseCreateGuarantor();
    }
  };

  return (
    <div className="flex justify-between items-center w-full">
      <Breadcrumbs
        separator={
          <Icon icon="lucide:chevron-right" className="text-light-neutral5" />
        }
        itemClasses={{
          item: ["text-gray-500", "hover:text-gray-700"],
          separator: "px-2",
          base: "font-medium",
        }}
        className="cursor-pointer"
      >
        {breadcrumbItems.map(({ key, label, stepIndex }) => {
          return (
            <BreadcrumbItem key={key}>
              <p
                className={
                  stepIndex === 2 ? "text-light-blue1 font-semibold" : ""
                }
              >
                {label}
              </p>
            </BreadcrumbItem>
          );
        })}
      </Breadcrumbs>
      <AtIcon
        library="iconify"
        name="material-symbols:close-small-rounded"
        onClick={handleClose}
        className="w-4 h-4 cursor-pointer"
      />
    </div>
  );
};
