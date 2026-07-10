// useToast.ts
import { addToast } from "@heroui/toast";

type ToastType = "primary" | "success" | "warning" | "danger" | "default";
type ToastVariant = "flat" | "bordered" | "solid";

interface ShowToastOptions {
  type?: ToastType;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  icon?: string;
  timeout?: number;
}

export const useToast = () => {
  function showToast({
    type = "primary",
    title = "Notificación",
    description = "",
    variant = "flat",
    icon,
    timeout = 3000,
  }: ShowToastOptions) {
    const colorStyles: Record<ToastType, { base: string; icon: string }> = {
      primary: {
        base: "bg-light-neutral9",
        icon: "text-light-blue4",
      },
      success: {
        base: "bg-light-green4",
        icon: "text-light-fbGreen2",
      },
      danger: {
        base: "bg-light-fbYellow3",
        icon: "text-light-fbYellow2",
      },
      warning: {
        base: "bg-light-fbRed4",
        icon: "text-light-fbRed2",
      },
      default: {
        base: "bg-white",
        icon: "text-neutral-600",
      },
    };

    const styles = colorStyles[type] || colorStyles["default"];

    addToast({
      title,
      description,
      color: type,
      variant,
      timeout,
      icon,
      classNames: {
        base: `${styles.base} border-none`,
        closeButton: "text-light-neutral2",
        title: "text-light-neutral1",
        description: "text-light-neutral4",
        icon: styles.icon,
      },
    });
  }

  return {
    showToast,
  };
};
