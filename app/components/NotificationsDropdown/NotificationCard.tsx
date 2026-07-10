import { AtButton, AtChip, AtTypographic } from "~/lib/atomic";
import { Notification, NotificationAction } from "~/api/notifications/types";
import {
  NotificationActionType,
  NotificationActionConfig,
  NotificationLabelConfig,
  NotificationTypeConfig,
} from "./types";

interface NotificationCardProps {
  notification: Notification;
  selectedTab: "unread" | "read";
  onActionClick: (
    actionType: NotificationActionType,
    notification: Notification,
    actionUrl?: NotificationAction["url"],
  ) => void;
  onNotificationClick?: (notification: Notification) => void;
}

export const NotificationCard = ({
  notification,
  selectedTab,
  onActionClick,
  onNotificationClick,
}: NotificationCardProps) => {
  const typeConfig = NotificationTypeConfig[notification.type];

  return (
    <div className="flex flex-col gap-3 bg-transparent rounded-lg w-full cursor-default">
      {/* Área clickeable de la notificación */}
      <div
        className="flex flex-col gap-3 hover:opacity-80 transition-opacity cursor-pointer"
        onClick={() => onNotificationClick?.(notification)}
      >
        <div className="flex justify-start items-center gap-3">
          {selectedTab === "unread" && (
            <div className="bg-light-fbRed2 rounded-full w-2 h-2"></div>
          )}
          <AtTypographic level="span" color="neutral5">
            {notification.createdAgo}
          </AtTypographic>

          <AtTypographic level="span" className={typeConfig.customColor}>{typeConfig.label}</AtTypographic>
          <div className="flex flex-wrap gap-1">
            {notification.labels.map((label, index) => {
              const labelConfig = NotificationLabelConfig[label];

              if (!labelConfig) {
                return (
                  <AtChip key={index} size="sm" variant="flat">
                    Estado
                  </AtChip>
                );
              }

              return (
                <AtChip
                  key={label}
                  size="sm"
                  className={`rounded-[4px] text-light-neutral9 ${labelConfig.chipColor}`}
                >
                  {labelConfig.label}
                </AtChip>
              );
            })}
          </div>
        </div>

        <AtTypographic level="p" className="line-clamp-2" color="neutral3">
          {notification.message}
        </AtTypographic>
      </div>

      <div className="flex justify-start items-center gap-4">
        {notification.actions.map((action) => {
          const actionConfig = NotificationActionConfig[action.type];
          const label = action.label ?? actionConfig.label;

          const handlePress = () => {
            onActionClick(action.type, notification, action.url);
          };

          if (actionConfig.isLink && action.url) {
            if (action.type === NotificationActionType.DOWNLOAD_DOCUMENT) {
              return (
                <AtButton
                  key={action.type}
                  size="sm"
                  className={`flex items-center gap-2 bg-light-blue1 hover:bg-light-blue2 rounded-lg p-3 text-light-neutral9 ${actionConfig.className}`}
                  onPress={handlePress}
                >
                  <AtTypographic level="span" color="neutral9">{label}</AtTypographic>
                </AtButton>
              );
            }
            return (
              <AtButton
                key={action.type}
                color="blue4"
                variant="light"
                onClick={handlePress}
              >
                {label}
              </AtButton>
            );
          }

          return (
            <AtButton
              key={action.type}
              variant="light"
              size="sm"
              className={`flex items-center gap-2 bg-light-blue1 ${actionConfig.className}`}
              onPress={handlePress}
            >
              <AtTypographic level="span">{label}</AtTypographic>
            </AtButton>
          );
        })}

        {selectedTab === "unread" && (
          <AtButton
            color="blue4"
            variant="light"
            onClick={() => {
              onActionClick(NotificationActionType.MARK_AS_READ, notification);
            }}
          >
            Marcar como leídos
          </AtButton>
        )}
      </div>
    </div>
  );
};
