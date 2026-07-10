import { useState } from "react";
import ChipNotifications, {
  ChipNotificationsProps,
} from "~/components/ChipNotifications";

interface NotificationsDashboardProps {
  chipNotifications: ChipNotificationsProps[];
}

const NotificationsDashboard = ({
  chipNotifications,
}: NotificationsDashboardProps) => {
  const [chipNotificationsLocal, setChipNotificationsLocal] =
    useState(chipNotifications);

  const handleClose = (item: string) => {
    setChipNotificationsLocal(
      chipNotifications.filter(
        (chipNotification) => chipNotification.key !== item
      )
    );
  };

  return (
    <div className="flex gap-2 w-full flex-col px-5 ">
      {chipNotifications.map((item: ChipNotificationsProps) => (
        <ChipNotifications
          {...item}
          key={item.key}
          onClose={() => handleClose(item.key)}
        />
      ))}
    </div>
  );
};

export default NotificationsDashboard;
