// Types, enums y configuraciones para NotificationsDropdown

export enum NotificationActionType {
  VIEW_FOLDER = "VIEW_FOLDER",
  MARK_AS_READ = "MARK_AS_READ",
  DOWNLOAD_DOCUMENT = "DOWNLOAD_DOCUMENT",
  START_PROCEDURE = "START_PROCEDURE",
}

export enum NotificationType {
  JURIDICAL_POLICY = "JURIDICAL_POLICY",
  INTELLIGENT_CONTRACT = "INTELLIGENT_CONTRACT",
  RPP_PROCEDURE = "RPP_PROCEDURE",
}

export enum NotificationLabel {
  INVESTIGATION = "INVESTIGATION",
  PENDING_PAYMENT = "PENDING_PAYMENT",
  COMPLETED = "COMPLETED",
}

export interface NotificationActionConfig {
  label: string;
  icon: string;
  className: string;
  isLink?: boolean;
}

export interface NotificationLabelConfig {
  label: string;
  chipColor: string;
}

export interface NotificationTypeConfig {
  label: string;
  customColor: string;
}

export interface NotificationsDropdownProps {
  className?: string;
}

// Configuraciones
export const NotificationActionConfig: Record<
  NotificationActionType,
  NotificationActionConfig
> = {
  [NotificationActionType.VIEW_FOLDER]: {
    label: "Ver carpeta",
    icon: "mdi:folder-eye-outline",
    className: "text-light-blue4 hover:bg-light-blue1/20",
    isLink: true,
  },
  [NotificationActionType.MARK_AS_READ]: {
    label: "Marcar como leído",
    icon: "mdi:check-circle-outline",
    className: "text-success-600 hover:bg-success-50",
  },
  [NotificationActionType.DOWNLOAD_DOCUMENT]: {
    label: "Descargar documento",
    icon: "mdi:download",
    className: "",
    isLink: true,
  },
  [NotificationActionType.START_PROCEDURE]: {
    label: "Iniciar trámite",
    icon: "mdi:play-circle-outline",
    className: "text-warning-600 hover:bg-warning-50",
    isLink: true,
  },
};

export const NotificationLabelConfig: Record<
  NotificationLabel,
  NotificationLabelConfig
> = {
  [NotificationLabel.INVESTIGATION]: {
    label: "En investigación",
    chipColor: "bg-light-blue2",
  },
  [NotificationLabel.PENDING_PAYMENT]: {
    label: "Pago pendiente",
    chipColor: "bg-light-green1",
  },
  [NotificationLabel.COMPLETED]: {
    label: "Completado",
    chipColor: "bg-light-green3",
  },
};

export const NotificationTypeConfig: Record<
  NotificationType,
  NotificationTypeConfig
> = {
  [NotificationType.JURIDICAL_POLICY]: {
    label: "Pólizas jurídicas",
    customColor: "text-light-blue2",
  },
  [NotificationType.INTELLIGENT_CONTRACT]: {
    label: "Contratos inteligentes",
    customColor: "text-light-purple1",
  },
  [NotificationType.RPP_PROCEDURE]: {
    label: "Trámites RPP",
    customColor: "text-light-fbOrage2",
  },
};

// Utility functions
export const getNotificationActionConfig = (type: NotificationActionType) => {
  return (
    NotificationActionConfig[type] ?? {
      label: "Acción",
      icon: "mdi:dots-horizontal",
      className: "text-default-500",
    }
  );
};
