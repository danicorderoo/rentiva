import { Icon } from "@iconify/react";
import { ColorHex, Color } from "~/lib/@types/colors";
import { AtTypographic } from "~/lib/atomic";

export interface FormBannerProps {
  number?: number;
  title?: string;
  subtitle?: string;
  icon?: string;
  variant?: "info" | "warning" | "success" | "error";
}

const variantStyles = {
  info: {
    wrapper: {
      backgroundColor: ColorHex[Color.Blue8],
    },
    text: { color: ColorHex[Color.Neutral2] },
    badge: {
      backgroundColor: ColorHex[Color.Blue1],
      color: ColorHex[Color.Neutral9],
    },
    icon: { color: ColorHex[Color.Blue4] },
  },
  warning: {
    wrapper: {
      backgroundColor: ColorHex[Color.FBYellow3],
      borderColor: ColorHex[Color.FBYellow2],
    },
    text: { color: ColorHex[Color.FBOrage1] },
    badge: {
      backgroundColor: ColorHex[Color.FBYellow2],
      color: ColorHex[Color.FBOrage1],
    },
    icon: { color: ColorHex[Color.FBYellow1] },
  },
  success: {
    wrapper: {
      backgroundColor: ColorHex[Color.Green4],
      borderColor: ColorHex[Color.Green2],
    },
    text: { color: ColorHex[Color.Green1] },
    badge: {
      backgroundColor: ColorHex[Color.FBGreen3],
      color: ColorHex[Color.Green1],
    },
    icon: { color: ColorHex[Color.Green2] },
  },
  error: {
    wrapper: {
      backgroundColor: ColorHex[Color.FBRed4],
      borderColor: ColorHex[Color.FBRed2],
    },
    text: { color: ColorHex[Color.FBRed3] },
    badge: {
      backgroundColor: ColorHex[Color.FBRed4],
      color: ColorHex[Color.FBRed1],
    },
    icon: { color: ColorHex[Color.FBRed1] },
  },
};

const FormBanner = ({
  number,
  title = "Información requerida",
  subtitle,
  icon = "material-symbols:info-outline-rounded",
  variant = "info",
}: FormBannerProps) => {
  const styles = variantStyles[variant];

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 rounded-lg"
      style={styles.wrapper}
    >
      <div className="flex-1">
        <div className="flex items-center gap-2">
          {number !== undefined && (
            <AtTypographic
              level="span"
              className="flex justify-center items-center p-3 rounded-full w-8 h-8"
              style={styles.badge}
            >
              {number}
            </AtTypographic>
          )}
          <AtTypographic level="span" style={styles.text}>
            {title}
          </AtTypographic>
        </div>
        {subtitle && (
          <AtTypographic level="p" className="opacity-80 mt-0.5" style={styles.text}>
            {subtitle}
          </AtTypographic>
        )}
      </div>
    </div>
  );
};

export default FormBanner;
