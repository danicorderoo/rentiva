import { Skeleton } from "@heroui/skeleton";

export interface CardColorsProps {
  name: string;
  value: string;
  color: {
    background?: string;
    text: string;
  };
  className?: string;
  loading?: boolean;
}

const CardColors = ({
  name,
  value,
  color,
  className,
  loading,
}: CardColorsProps) => {
  if (loading) {
    return <Skeleton className="w-64 h-16 rounded-lg" />;
  }
  return (
    <div
      className={`flex-shrink-0 ${
        color.background ? "w-32" : "w-64"
      } min-h-16 ${
        color.background ? "py-4 px-3" : "py-2 px-4"
      } rounded-lg shadow-sm  transition-colors ${
        color.background ? color.background : "bg-white"
      } ${className}`}
    >
      <div
        className={`${color.background ? "text-xs" : "text-sm"} ${
          color.background ? "font-medium" : "font-semibold"
        } mb-2 ${color.text}`}
      >
        {name}
      </div>
      <div
        className={`text-sm ${
          color.background ? "font-semibold" : "font-normal"
        } text-light-neutral1`}
      >
        {value}
      </div>
    </div>
  );
};

export default CardColors;
