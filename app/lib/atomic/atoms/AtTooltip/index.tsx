import { Tooltip } from "@heroui/tooltip";
import clsx from "clsx";
import { AtTooltipProps } from "./types";
import AtIcon from "../AtIcon";
export * from "./types";

const atTooltip = ({
  title,
  content,
  icon,
  className,
  variant = "info",
  placement = "top",
}: AtTooltipProps) => {
  // Estilos base de HeroUI
  const baseClasses = clsx(
    "inline-flex items-center justify-center",
    "transition-colors duration-200",
    className
  );

  // Variantes de estilo según el tipo
  const variantClasses = clsx({
    "": variant === "info",
    "text-yellow-600 bg-yellow-50": variant === "warning",
    "text-light-fbRed1-600 bg-light-fbRed1-50": variant === "error",
  });

  return (
    <Tooltip
      placement={placement}
      content={
        <div className={`p-3 max-w-xs ${variantClasses}`}>
          <div className="flex items-start gap-2 flex-col">
            <div className="flex items-start justify-between gap-2">
              <AtIcon
                library="iconify"
                name="material-symbols:info-outline-rounded"
                className=" text-light-neutral4 w-3 h-3 mt-1"
              />

              <h4 className="font-semibold text-sm text-light-neutral2">
                {title}
              </h4>
            </div>
            <p className="text-xs font-medium text-light-neutral4">{content}</p>
          </div>
        </div>
      }
    >
      <span className={clsx(baseClasses, "cursor-pointer")}>
        <AtIcon
          library="iconify"
          name="material-symbols:info-outline-rounded"
          className=" text-light-neutral4 w-3 h-3"
        />
      </span>
    </Tooltip>
  );
};

export default atTooltip;
