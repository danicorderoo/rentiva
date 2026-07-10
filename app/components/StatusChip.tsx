import { AtChip, AtChipProps, AtIcon } from "~/lib/atomic/atoms";
import { AtButton } from "~/lib/atomic/atoms";
import { Color } from "~/lib/@types";

export type StatusChipState = "pending" | "completed" | "missing" | "link_sent";

export interface StatusChipAction {
  label?: string;
  icon?: string;
  onClick: () => void;
  disabled?: boolean;
  borderColor?: string;
  iconColor?: `${Color}`;
  iconName: string;
}

interface StatusChipProps {
  label: string;
  labelColor?: AtChipProps["color"];
  labelVariant?: AtChipProps["variant"];
  status: StatusChipState;
  missingFields?: string[];
  actions?: StatusChipAction[];
  /**
   * Al hacer click en el indicador "Faltan datos" (solo cuando status es
   * "missing"): lleva a la vista "Ver info" enfocando los datos que faltan de
   * esta parte. Si no se provee, se muestra el badge informativo de siempre.
   */
  onShowMissing?: () => void;
}

const statusConfig: Record<
  StatusChipState,
  { icon: string; text: string; colorClass: string }
> = {
  pending: {
    icon: "material-symbols:error-outline-rounded",
    text: "Pendiente",
    colorClass: "text-light-fbRed2",
  },
  completed: {
    icon: "material-symbols:check-circle-outline-rounded",
    text: "Completado",
    colorClass: "text-light-green2",
  },
  missing: {
    icon: "material-symbols:warning-outline-rounded",
    text: "Faltan datos",
    colorClass: "text-light-fbOrage2",
  },
  link_sent: {
    icon: "material-symbols:gpp-maybe-outline-rounded",
    text: "Link enviado",
    colorClass: "text-light-fbYellow2",
  },
};

const StatusChip = ({
  label,
  labelColor = "neutral1",
  labelVariant = "solid",
  status,
  missingFields = [],
  actions = [],
  onShowMissing,
}: StatusChipProps) => {
  const config = statusConfig[status];

  // "Faltan datos" como botón (estilo bordeado, igual que los íconos de acción).
  // Al hacer click lleva a la vista "Ver info" con la info específica que falta.
  const missingButton = (
    <button
      type="button"
      onClick={onShowMissing}
      className="flex justify-center items-center px-2 border border-light-blue4 rounded-lg w-full h-8 text-light-blue4 text-xs"
    >
      {config.text}
    </button>
  );

  // Badge informativo para estados distintos de "missing" (completado,
  // pendiente, link enviado).
  const statusBadge = (
    <span
      className={`flex gap-1 items-center cursor-pointer ${config.colorClass}`}
    >
      <AtIcon
        name={config.icon}
        className={`h-[14px] w-[14px] ${config.colorClass}`}
      />
      {config.text}
    </span>
  );

  return (
    <div className="flex justify-between items-center bg-light-neutral8 p-4 border border-light-neutral6 rounded-lg w-full">
      <div className="flex items-center gap-5">
        <AtChip color={labelColor} variant={labelVariant} size="sm" radius="sm">
          {label}
        </AtChip>
      </div>

      <div
        className={`flex gap-2 ${
          status === "missing" ? "flex-col items-stretch" : "items-center"
        }`}
      >
        {status === "missing" ? missingButton : statusBadge}

        {actions.length > 0 && (
          <div
            className={`flex items-center gap-2 ${
              status === "missing" ? "justify-between w-full" : ""
            }`}
          >
            {actions.map((action, i) => (
              <AtButton
                key={i}
                size="sm"
                variant="bordered"
                isDisabled={action.disabled}
                onClick={action.onClick}
                isIconOnly={!action.label}
                className={`h-8 w-8 min-w-0 p-0 border ${
                  action.borderColor
                    ? `border-${action.borderColor}`
                    : "border-light-blue4 "
                }`}
              >
                <AtIcon
                  library="iconify"
                  name={action.iconName}
                  color={action.iconColor ?? "blue4"}
                  colorSource="text-color"
                  className="m-0 p-0 font-normal"
                />
                {action.label}
              </AtButton>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusChip;
