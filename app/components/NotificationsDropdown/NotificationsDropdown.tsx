import { Badge } from "@heroui/badge";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { useNavigate } from "@remix-run/react";
import { Tabs, Tab } from "@heroui/tabs";
import { Notification, NotificationStatus } from "~/api/notifications/types";
import { NotificationsDropdownProps } from "./types";
import { useNotificationsDropdown } from "./useNotificationsDropdown";
import { NotificationCard } from "./NotificationCard";
import { AtIcon } from "~/lib/atomic/atoms";
import { AtTypographic } from "~/lib/atomic";

const NotificationsDropdown = ({
  className = "bg-light-neutral9",
}: NotificationsDropdownProps) => {
  const navigate = useNavigate();
  const {
    selectedTab,
    setSelectedTab,
    currentNotifications,
    isLoading,
    unreadCount,
    handleNotificationClick,
    handleNotificationAction,
  } = useNotificationsDropdown({
    initialStatus: NotificationStatus.UNREAD,
    pageSize: 20,
    enablePagination: false,
  });

  return (
    <div className={className}>
      <Dropdown className="flex justify-between">
        <DropdownTrigger>
          <div className="flex items-center gap-4 cursor-pointer">
            <Badge
              content={unreadCount}
              color="danger"
              isInvisible={!unreadCount}
            >
              <AtIcon
                library="iconify"
                name="material-symbols:notifications-outline-rounded"
                className="text-2xl"
              />
            </Badge>
          </div>
        </DropdownTrigger>

        <DropdownMenu
          aria-label="Notifications"
          className="flex gap-4 shadow-none p-4 min-w-[500px] h-[100%]"
        >
          {/* Header con título */}
          <DropdownItem
            key="header"
            isReadOnly
            className="data-[focus=true]:!bg-transparent data-[hover=true]:!bg-transparent hover:!bg-transparent pb-2 cursor-default pointer-events-none"
          >
            <div className="flex justify-between items-center">
              <AtTypographic level="h3" color="neutral1">
                Notificaciones
              </AtTypographic>
            </div>
          </DropdownItem>

          {/* Tabs para leídas/no leídas */}
          <DropdownItem
            key="tabs"
            isReadOnly
            className="data-[focus=true]:!bg-transparent data-[hover=true]:!bg-transparent hover:!bg-transparent pb-2 cursor-default"
          >
            <div className="flex justify-center w-full">
              <Tabs
                selectedKey={
                  selectedTab === NotificationStatus.UNREAD ? "unread" : "read"
                }
                onSelectionChange={(key) =>
                  setSelectedTab(
                    key === "unread"
                      ? NotificationStatus.UNREAD
                      : NotificationStatus.READ,
                  )
                }
                aria-label="Notifications tabs"
                variant="solid"
                radius="full"
                size="md"
                classNames={{
                  tabList: "bg-light-neutral7 p-1 rounded-lg",
                  tab: "px-5 h-10 rounded-lg transition-all",
                  tabContent:
                    "group-data-[selected=true]:text-light-neutral1 font-semibold",
                  cursor: "bg-light-neutral9 rounded-lg",
                }}
              >
                <Tab
                  key="unread"
                  title={
                    <div className="flex items-center gap-2">
                      <AtTypographic level="span">Sin leer</AtTypographic>
                    </div>
                  }
                />
                <Tab key="read" title="Leídas" />
              </Tabs>
            </div>
          </DropdownItem>

          {isLoading ? (
            <DropdownItem
              key="loading"
              isReadOnly
              className="data-[focus=true]:!bg-transparent data-[hover=true]:!bg-transparent hover:!bg-transparent py-6 cursor-default pointer-events-none"
            >
              <div className="flex justify-center">
                <AtIcon
                  library="iconify"
                  name="svg-spinners:bars-scale"
                  className="text-2xl"
                />
              </div>
            </DropdownItem>
          ) : (
            <>
              {currentNotifications.length > 0 && (
                <>
                  {currentNotifications
                    .slice(0, 3)
                    .map((notification: Notification) => (
                      <DropdownItem
                        key={notification._id}
                        isReadOnly
                        className="bg-light-neutral8 data-[focus=true]:!bg-light-neutral8 data-[hover=true]:!bg-light-neutral7 hover:!bg-light-neutral7 my-2 p-4 rounded-lg cursor-default"
                        textValue={notification.title}
                      >
                        <NotificationCard
                          notification={notification}
                          selectedTab={
                            selectedTab === NotificationStatus.UNREAD
                              ? "unread"
                              : "read"
                          }
                          onActionClick={handleNotificationAction}
                          onNotificationClick={handleNotificationClick}
                        />
                      </DropdownItem>
                    ))}
                </>
              )}

              <DropdownItem
                key="view-all"
                onClick={() => navigate("/notifications")}
                className="data-[focus=true]:!bg-light-blue1 data-[hover=true]:!bg-light-blue1 hover:!bg-light-blue1 mt-4 p-0 rounded-lg"
              >
                <div className="flex justify-center w-full">
                  <div className="flex justify-center items-center gap-2 bg-light-blue4 hover:bg-light-blue5 p-3 rounded-lg w-full text-light-neutral9 transition-colors cursor-pointer">
                    <AtTypographic level="span">
                      Ver todas las notificaciones
                    </AtTypographic>
                  </div>
                </div>
              </DropdownItem>

              {currentNotifications.length === 0 && (
                <DropdownItem
                  key="empty"
                  isReadOnly
                  className="data-[focus=true]:!bg-transparent data-[hover=true]:!bg-transparent hover:!bg-transparent py-8 cursor-default pointer-events-none"
                >
                  <div className="bg-black text-center">
                    <AtIcon
                      library="iconify"
                      color="neutral4"
                      colorSource="text-color"
                      name="material-symbols:notifications-off-outline"
                      className="mx-auto mb-2 text-3xl"
                    />
                    <AtTypographic level="p" color="neutral3">
                      {selectedTab === NotificationStatus.UNREAD
                        ? "No tienes notificaciones nuevas"
                        : "No hay notificaciones leídas"}
                    </AtTypographic>
                  </div>
                </DropdownItem>
              )}
            </>
          )}
        </DropdownMenu>
      </Dropdown>
    </div>
  );
};

export default NotificationsDropdown;
