import { useParams, useNavigate } from "@remix-run/react";
import { useEffect } from "react";
import { TmDashboard } from "~/lib/atomic/templates";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { Icon } from "@iconify/react";
import { useNotifications } from "~/hooks/useNotifications";

const NotificationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { markNotificationAsRead } = useNotifications();

  useEffect(() => {
    // Marcar la notificación como leída cuando se abre
    if (id) {
      markNotificationAsRead[0]({
        variables: {
          id: [id],
        },
      }).catch((error) => {
        console.error("Error marking notification as read:", error);
      });
    }
  }, [id, markNotificationAsRead]);

  const handleBackToNotifications = () => {
    navigate("/notifications");
  };

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col gap-6 p-6">
        {/* Header con botón de regreso */}
        <div className="flex items-center gap-4">
          <AtButton
            variant="light"
            size="sm"
            onClick={handleBackToNotifications}
            className="flex items-center gap-2"
          >
            <Icon icon="material-symbols:arrow-back-rounded" />
            Volver a notificaciones
          </AtButton>
        </div>

        {/* Título */}
        <AtTypographic level="h3">Detalle de notificación</AtTypographic>

        {/* Contenido de la notificación */}
        <div className="bg-light-neutral8 p-6 rounded-lg">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <AtTypographic level="span" color="neutral5">ID: {id}</AtTypographic>
              <div className="flex items-center gap-2">
                <div className="bg-light-green1 rounded-full w-2 h-2"></div>
                <AtTypographic level="span" color="neutral3">Leída</AtTypographic>
              </div>
            </div>

            <div className="pt-4 border-light-neutral6 border-t">
              <AtTypographic level="p" color="neutral3">
                Esta notificación ha sido marcada como leída automáticamente.
              </AtTypographic>
              <AtTypographic level="p" color="neutral5" className="mt-2">
                Para ver más detalles o realizar acciones específicas, regresa a
                la lista de notificaciones.
              </AtTypographic>
            </div>
          </div>
        </div>

        {/* Botón de acción */}
        <div className="flex justify-start">
          <AtButton
            color="blue4"
            onClick={handleBackToNotifications}
            className="flex items-center gap-2"
          >
            <Icon icon="material-symbols:list-rounded" />
            Ver todas las notificaciones
          </AtButton>
        </div>
      </div>
    </TmDashboard>
  );
};

export default NotificationDetail;
