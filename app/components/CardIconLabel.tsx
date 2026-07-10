import { Skeleton } from "@heroui/skeleton";
import { Icon } from "@iconify/react";
import { Link } from "@remix-run/react";
import { AtTypographic } from "~/lib/atomic/atoms";

interface CardIconLabelProps {
  icon: string;
  label: string;
  children: React.ReactNode;
  href: string;
  /**
   * @deprecated
   * Use `className` instead for custom styling.
   * This prop is kept for backward compatibility.+
   * @default false
   * Miss spelling in the original code.
   * It should be `topBorder` instead of `topBorde`.
   * @DanielCordero
   */
  topBorde?: boolean;
  className?: string;
  loading?: boolean;
}
const CardIconLabel = ({
  icon,
  label,
  children,
  href,
  topBorde,
  className,
  loading,
}: CardIconLabelProps) => {
  return (
    <div
      className={`flex flex-col gap-4 px-5 py-4 ${className} align-start w-full`}
    >
      <div
        className={`${topBorde && "bg-light-neutral6 h-[1px] w-full"}`}
      ></div>
      <div className="flex justify-between items-center">
        {!loading ? (
          <div className="flex items-center gap-2">
            <Icon
              icon={icon}
              width="16"
              height="16"
              className="text-DeepVioletGray"
            />
            <AtTypographic
              color="neutral1"
              level="p"
              className="font-semibold text-base"
            >
              {label}
            </AtTypographic>
          </div>
        ) : (
          <Skeleton className="rounded-lg w-28 h-5" />
        )}
        {!loading && href ? (
          <div className="flex items-center gap-2">
            <Link to={href} className="flex items-center gap-2 pr-3">
              <AtTypographic level="p" color="blue1" className="hover:underline">
                Ver todo
              </AtTypographic>
            </Link>
          </div>
        ) : (
          <Skeleton className="rounded-lg w-28 h-5" />
        )}
      </div>

      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
};

export default CardIconLabel;
