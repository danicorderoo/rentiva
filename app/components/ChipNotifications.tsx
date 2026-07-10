import { useState } from "react";

import { Link } from "@remix-run/react";
import { AtIcon, AtTypographic } from "~/lib/atomic/atoms";

export interface ChipNotificationsProps {
  key: string;
  className?: string;
  onClose?: (item: string) => void;
  type: "warning" | "error" | "info" | "success";
  label: string;
  link?: { label: string; href: string };
  customColor?: string;
  customBackground?: string;
}

const ChipNotifications = ({
  onClose,
  className,
  type,
  label,
  link,
  customColor,
  customBackground,
  key,
}: ChipNotificationsProps) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose?.(key);
    }, 300);
  };

  return (
    <div
      key={key}
      className={`transition-all duration-300 ease-in-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      } flex items-center justify-between h-[48px] px-6 py-1 rounded-lg ${className} ${customColor} ${
        type === "info"
          ? "bg-light-neutral9"
          : type === "warning"
          ? "bg-light-fbRed4"
          : ""
      }`}
    >
      <div className="flex items-center gap-4">
        {type === "info" && (
          <AtIcon
            library="iconify"
            color="blue4"
            name="material-symbols:error-outline-rounded"
            className="w-5 h-5"
          />
        )}
        {type === "warning" && (
          <AtIcon
            library="iconify"
            name="material-symbols:gpp-maybe-outline-rounded"
            color="fbRed2"
            colorSource="text-color"
            className="text-xl"
          />
        )}
        {type === "error" && (
          <AtIcon
            library="iconify"
            name="material-symbols:error-outline-rounded"
            color="fbRed2"
            colorSource="text-color"
            className="text-sm"
          />
        )}
        {type === "success" && (
          <AtIcon
            library="iconify"
            name="material-symbols:check-circle-outline-rounded"
            color="blue4"
            colorSource="text-color"
            className="text-sm"
          />
        )}
        <div className="flex items-center gap-5">
          <AtTypographic level="span" color="neutral1" className="truncate">
            {label}
          </AtTypographic>
          {link && (
            <Link
              to={link.href}
              className="font-semibold text-light-blue1 text-xs hover:underline truncate"
            >
              {link.label}
            </Link>
          )}
        </div>
      </div>
      <div className="flex justify-end items-center gap-2 mr-0 w-1/3">
        {customBackground && (
          <img src={customBackground} alt="Chip" className="w-full h-10" />
        )}
        <button onClick={handleClose} className="hover:opacity-70 text-current">
          <AtIcon
            library="iconify"
            name="material-symbols:close-rounded"
            color="neutral2"
            colorSource="text-color"
            className="text-sm"
          />
        </button>
      </div>
    </div>
  );
};

export default ChipNotifications;
