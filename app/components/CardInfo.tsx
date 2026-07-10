import { Card, CardBody } from "@heroui/card";
import { Spinner } from "@heroui/spinner";
import { Tooltip } from "@heroui/tooltip";
import { Icon } from "@iconify/react";
import { AtIcon, AtTypographic } from "~/lib/atomic/atoms";

export interface CardInfoProps {
  count: number;
  title: string | React.ReactNode;
  description?: string;
  tooltip?: string;
  color?: string;
  secondaryColor?: string;
  loading?: boolean;
}

const CardInfo = ({
  count,
  title,
  description,
  tooltip,
  color,
  secondaryColor,
  loading,
}: CardInfoProps) => {
  return (
    <Card className="flex items-center gap-4 bg-light-neutral9 p-0 rounded-lg min-w-[305px] min-h-[88px]">
      <CardBody className="flex flex-row items-center gap-4">
        <div
          className={`flex items-center justify-center w-[60px] h-[60px] rounded-full ${secondaryColor} ${color} text-xl font-semibold`}
        >
          {loading ? <Spinner size="sm" color="current" /> : count}
        </div>
        <div>
          <div className="flex justify-start items-start gap-1">
            <span className="font-semibold text-light-neutral1 text-base">
              {title}
            </span>
            <Tooltip
              color="default"
              content={tooltip}
              delay={1000}
              className="bg-white p-5 w-[200px] cursor-pointer"
            >
              <div>
                <AtIcon
                  library="iconify"
                  name="material-symbols:info-outline-rounded"
                  className="mt-1 w-4 h-4 cursor-pointer"
                />
              </div>
            </Tooltip>
          </div>
          <AtTypographic level="p" color="neutral4" className="text-muted-foreground">
            {description}
          </AtTypographic>
        </div>
      </CardBody>
    </Card>
  );
};

export default CardInfo;
