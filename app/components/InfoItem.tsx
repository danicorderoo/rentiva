import { Color } from "~/lib/@types";
import { AtButton } from "~/lib/atomic";
import { AtIcon } from "~/lib/atomic/atoms";

type VerificationStatus = "unverified" | "verified" | "not-verified";

interface InfoItemProps {
  label: string;
  value: string;
  status?: VerificationStatus;
  onVerify?: () => void;
  loading?: boolean;
}

const InfoItem = ({
  label,
  value,
  status = "unverified",
  onVerify,
  loading: isLoading = false,
}: InfoItemProps) => {
  const statusConfig = {
    verified: {
      icon: "mdi:check-circle",
      color: "green1",
      text: "Verificado",
      showButton: true,
      showStatus: true,
    },
    "not-verified": {
      icon: "mdi:close-circle",
      color: "fbRed1",
      text: "No verificado",
      showButton: true,
      showStatus: true,
    },
    unverified: {
      icon: "",
      color: "",
      text: "",
      showButton: true,
      showStatus: false,
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <div className="flex justify-between items-center gap-4">
      <div className="flex flex-grow gap-4">
        <div className="flex-grow py-2">
          <div className="flex items-center gap-1">
            <p
              className={`text-xs font-semibold ${
                value ? "text-light-neutral1" : "text-light-fbRed1"
              }`}
            >
              {label}
              {!value && " *"}
            </p>
          </div>
          <p
            className={`text-sm font-normal ${
              value ? "text-light-neutral2" : "text-light-fbRed1"
            }`}
          >
            {value || "--"}
          </p>
        </div>

        {currentStatus.showStatus && (
          <div className="flex justify-center items-center min-w-[120px]">
            <div className="flex items-center gap-3">
              <AtIcon
                library="iconify"
                name={currentStatus.icon}
                color={currentStatus.color as Color}
                colorSource="text-color"
                className={`text-${currentStatus.color} text-base ml-1`}
              />
              <p
                className={`text-xs font-semibold text-${currentStatus.color}`}
              >
                {currentStatus.text}
              </p>
            </div>
          </div>
        )}
      </div>

      {currentStatus.showButton && onVerify && status === "not-verified" && (
        <div>
          <AtButton
            className="bg-light-blue1 text-white text-xs"
            onClick={onVerify}
            isDisabled={isLoading}
            isLoading={isLoading}
          >
            {isLoading ? "Enviando..." : `Verificar ${label}`}
          </AtButton>
        </div>
      )}
    </div>
  );
};

export default InfoItem;
