import { CardIconLabel, CardInfo } from "~/components";
import { CardInfoProps } from "~/components/CardInfo";
import { useDashboardPage } from "../useDashboardPage";

const Statistics = () => {
  const { statistics, allLoading } = useDashboardPage();

  return (
    <CardIconLabel
      icon="material-symbols:assignment-outline-rounded"
      label="Resumen de operaciones"
      href="/transactions"
    >
      <div className="flex justify-between gap-4 flex-wrap">
        {statistics.map((item: CardInfoProps) => (
          <CardInfo
            key={`${item.title}-${item.count}`}
            color={item.color}
            secondaryColor={item.secondaryColor}
            count={item.count}
            title={item.title}
            description={item.description}
            tooltip={item.tooltip}
            loading={allLoading}
          />
        ))}
      </div>
    </CardIconLabel>
  );
};

export default Statistics;
