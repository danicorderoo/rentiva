import React from "react";
import { AtChip, AtChipProps, AtTypographic } from "~/lib/atomic";
import { Color } from "~/lib/@types";
import { AtIcon } from "~/lib/atomic/atoms";

export interface InfoCardProps {
  icon?: string;
  title: string;
  subtitle?: string;
  /** Array of chip objects with label and color */
  chips?: AtChipProps[];
  /** Type or category text */
  type?: string;
  /** Description or additional details */
  description?: string;
  /** Layout direction - horizontal or vertical */
  direction?: "horizontal" | "vertical";
  /** Additional CSS classes */
  className?: string;
}

const CardListIcon: React.FC<InfoCardProps> = ({
  icon,
  title,
  subtitle,
  chips = [],
  type,
  description,
  direction = "horizontal",
  className = "",
}) => {
  const isHorizontal = direction === "horizontal";

  return (
    <div
      role="article"
      aria-label={`${title} card`}
      className={`bg-content1 rounded-lg p-4 ${
        isHorizontal ? "flex items-center" : "flex flex-col"
      } ${className}`}
    >
      {icon && (
        <div className={`${isHorizontal ? "mr-4" : "mb-3"} flex-shrink-0`}>
          <AtIcon
            library="iconify"
            name={icon}
            color="blue1"
            colorSource="text-color"
            className="w-6 h-6"
          />
        </div>
      )}

      <div className="flex-1">
        <div
          className={`flex ${
            isHorizontal ? "items-center" : "flex-col"
          } gap-3 mb-1`}
        >
          <AtTypographic level="h3">{title}</AtTypographic>
          <AtTypographic level="p" color="neutral4">{subtitle}</AtTypographic>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {chips.map((chip, index) => (
                <AtChip
                  key={`${chip.children ?? chip.title}-${index}`}
                  color={chip.color as Color}
                  size="sm"
                  variant="solid"
                  className="rounded-lg"
                >
                  {chip.title}
                </AtChip>
              ))}
            </div>
          )}
        </div>

        {(type || description) && (
          <div>
            {type && (
              <AtTypographic level="span" color="blue1">
                {type}
              </AtTypographic>
            )}
            {type && description && (
              <AtTypographic level="span" className="mx-1 text-foreground-400">•</AtTypographic>
            )}
            {description && (
              <AtTypographic level="span" className="text-foreground-500">{description}</AtTypographic>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CardListIcon;
