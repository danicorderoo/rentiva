import { useCallback, useEffect, useMemo, useState } from "react";
import { MonthlyCommission } from "~/api/commission/types";
import {
  GetNotificationsVariables,
  NotificationStatus,
} from "~/api/notifications/types";
import { TransactionStats } from "~/api/transactions/types";
import { ChipNotificationsProps } from "~/components/ChipNotifications";
import {
  useCommission,
  useNotifications,
  useTransaction,
  useWorkspace,
} from "~/hooks";
import { infoCard } from "~/pages/dashboard/utils";
import { useDashboardStore } from "~/store/dashboardStore";
import {
  getMonthName,
  hasMissingConfig,
  monthLabels,
  SelectedPeriodEnum,
} from "~/utils";
import { useSettingsPage } from "../settings/useSettingsPage";

export const useDashboardPage = () => {
  const { user } = useSettingsPage();
  const { getWorkspace } = useWorkspace();
  const { getTransactionStats, getManyTransaction } = useTransaction();
  const { selectedPeriod } = useDashboardStore();
  const { getMonthlyCommissions } = useCommission();
  const { workspace } = useSettingsPage();
  const { getNotifications } = useNotifications();

  const hasMissing = user && hasMissingConfig(user);

  const variablesNotification: GetNotificationsVariables = {
    status: NotificationStatus.UNREAD,
    pagination: {
      page: 1,
      limit: 9,
    },
  };

  const {
    data: notificationsData,
    refetch: refetchNotifications,
    loading: notificationsLoading,
  } = getNotifications;

  const [commissionCarouselMensual, setCommissionCarouselMensual] =
    useState<any>([]);

  const { data: dataWorkspace, loading } = getWorkspace;
  const idWorkspace = dataWorkspace?.getWorkspace?._id || "";

  const mapInfoCardWithStats = (stats: TransactionStats | undefined) => {
    if (!stats) return infoCard;

    const byStatus = stats.byStatus ?? ({} as TransactionStats["byStatus"]);
    const sum = (...keys: (keyof TransactionStats["byStatus"])[]) =>
      keys.reduce((acc, key) => acc + (byStatus[key] ?? 0), 0);

    const counts = [
      sum("NEW", "DATA", "RESEARCH", "UNSIGNED", "ACTIVE"),
      sum("SIGNED"),
      sum("EXPIRED", "ARCHIVED", "LAWSUIT", "CLAIM"),
      sum("RENEWAL_PENDING"),
    ];

    return infoCard.map((card, index) => ({ ...card, count: counts[index] }));
  };

  const getValueStyle = (value: number) => {
    if (value > 0)
      return {
        background: "bg-light-green1",
        text: "text-light-green1",
      };
    if (value < 0)
      return {
        background: "bg-light-fbRed1",
        text: "text-light-fbRed1",
      };
    return { background: "bg-light-neutral8", text: "text-light-neutral6" };
  };

  const commissionCarousel = useMemo(() => {
    if (selectedPeriod === SelectedPeriodEnum.YEARLY) {
      return commissionCarouselMensual;
    }
    if (selectedPeriod === SelectedPeriodEnum.MONTHLY) {
      return commissionCarouselMensual;
    }
    if (selectedPeriod === SelectedPeriodEnum.WEEKLY) {
      return commissionCarouselMensual;
    }
    if (selectedPeriod === SelectedPeriodEnum.DAILY) {
      return commissionCarouselMensual;
    }
    return [];
  }, [selectedPeriod]);

  const {
    data: transactionStatsData,
    loading: transactionStatsLoading,
    refetch: transactionStatsRefetch,
  } = getTransactionStats;

  const {
    data: manyTransactionsData,
    loading: transactionLoading,
    refetch: transactionRefetch,
  } = getManyTransaction;

  const { data: commissionsData, refetch: commissionsRefetch } =
    getMonthlyCommissions;

  const queryVariablesComissions = useMemo(
    () => ({
      year: 2025,
      month: 12,
    }),
    [],
  );

  const refetchCommissions = useCallback(() => {
    commissionsRefetch(queryVariablesComissions);
  }, [commissionsRefetch, queryVariablesComissions]);

  const refetchTransactions = useCallback(() => {
    transactionRefetch({ workSpaceId: idWorkspace });
  }, [commissionsRefetch]);
  const refetchTransactionsStats = useCallback(() => {
    transactionStatsRefetch({ workSpaceId: idWorkspace });
  }, [commissionsRefetch]);

  useEffect(() => {
    refetchCommissions();
    refetchTransactions();
    refetchTransactionsStats();
  }, [refetchCommissions]);

  useEffect(() => {
    const commissionCarouselMensual =
      commissionsData?.getMonthlyComissions?.map((commission) => ({
        name: `${getMonthName(commission.month)} ${commission.year}`,
        value: `${commission.total >= 0 ? "+" : "-"}$${Math.abs(
          commission.total,
        ).toLocaleString()}`,
        color: getValueStyle(commission.total),
      }));

    setCommissionCarouselMensual(commissionCarouselMensual);
  }, [commissionsData]);

  const mapCommissionDataGraph = (data: MonthlyCommission[] | undefined) => {
    return data?.map((item) => ({
      month: monthLabels[item.month],
      amount: item.total,
    }));
  };

  const commissionDataGraph = mapCommissionDataGraph(
    commissionsData?.getMonthlyComissions,
  );

  const validData = commissionDataGraph?.every((item) => item.amount === 0)
    ? []
    : commissionDataGraph;

  const transactionStats = transactionStatsData?.getTransactionStats;
  const statistics = mapInfoCardWithStats(transactionStats);
  const manyTransactions =
    manyTransactionsData?.getManyTransactions?.transactions || [];

  const allLoading =
    transactionStatsLoading ||
    transactionLoading ||
    loading ||
    notificationsLoading;

  const lastThree = validData?.slice(-3) ?? [];
  const lastSix = validData?.slice(-6) ?? [];

  const chartDataBar = {
    labels: lastSix?.map((data) => data.month),
    datasets: [
      {
        label: "Comisiones ($)",
        data: lastSix?.map((data) => data.amount),
        backgroundColor: [
          "#CDEAE4",
          "#9AD1C9",
          "#CDEAE4",
          "#1E6F72",
          "#CDEAE4",
        ],
        borderColor: [
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
        ],
        borderWidth: 0,
      },
    ],
  };

  const chartDataPie = {
    labels: lastThree.map((data) => data.month),
    datasets: [
      {
        label: "Comisiones ($)",
        data: lastThree.map((data) => data.amount),
        backgroundColor: ["#59A9FF", "#46D9D9", "#D590FF"],
        borderColor: [
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
          "rgba(255, 255, 255, 1)",
        ],
        borderWidth: 3,
      },
    ],
  };

  const ChipNotifications: ChipNotificationsProps[] = [
    // {
    //   key: "1",
    //   label: "¡Refiere y gana!",
    //   type: "info",
    //   link: { label: "Únete a nuestro programa", href: "/transactions" },
    //   customColor: "text-light-blue4",
    //   customBackground: ImageChip,
    // },
    ...(hasMissing
      ? [
          {
            key: "2",
            label: "Faltan datos en tu configuración",
            type: "warning" as const,
            link: { label: "Ir a configuración", href: "/settings" },
            customColor: "text-light-blue4",
          },
        ]
      : []),
  ];

  return {
    dataWorkspace,
    statistics,
    manyTransactions,
    commissionCarouselMensual,
    chartDataBar,
    chartDataPie,
    allLoading,
    ChipNotifications,
  };
};
