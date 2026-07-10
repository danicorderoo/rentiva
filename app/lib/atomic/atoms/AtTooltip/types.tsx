export interface AtTooltipProps {
  title: string;
  content: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: "info" | "warning" | "error";
  placement?: "top" | "bottom" | "left" | "right";
}
