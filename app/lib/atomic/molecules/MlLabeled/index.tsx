import clsx from "clsx";
import { AtTooltip, AtTypographic } from "@/atomic/atoms";

import { MlLabeledProps } from "./types";
export * from "./types";

const MlLabeled = ({
  label,
  required,
  tooltip,
  errorLabel,
  error,
  description,
  className,
  children,
  readOnly,
}: MlLabeledProps) => {
  // En modo lectura el label debe verse más grande que el valor.
  const labelSize = readOnly ? "text-sm" : "text-xs";
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {label && (
        <div className="flex items-center gap-1">
          <AtTypographic
            {...label}
            className={`
              font-semibold ${labelSize}
              ${error ? "text-light-fbRed2" : "text-current"}
            `}
            colorSource="color"
          >
            {label?.title}
          </AtTypographic>
          {required && (
            <AtTypographic
              level="span"
              className={`
              font-semibold ${labelSize}
              ${error ? "text-light-fbRed2" : "text-current"}
            `}
              colorSource="text-color"
              color="fbRed2"
            >
              *
            </AtTypographic>
          )}
          {tooltip && <AtTooltip {...tooltip} />}
        </div>
      )}

      {children}

      <div className="min-h-[20px]">
        {error && errorLabel ? (
          <AtTypographic
            {...errorLabel}
            className={clsx("text-light-fbRed2 text-xs", errorLabel.className)}
            color="fbRed2"
            colorSource="color"
          />
        ) : (
          !readOnly &&
          description && (
            <AtTypographic
              {...description}
              className={clsx(
                "text-light-neutral4 text-xs",
                description.className,
              )}
              color="neutral4"
              colorSource="color"
            />
          )
        )}
      </div>
    </div>
  );
};

export default MlLabeled;
