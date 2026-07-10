import { TransactionStatus } from "~/api/transactions/types";

export interface Collaborator {
  _id: string;
  name: string;
}

export interface Owner {
  owner?: {
    name?: string;
    surename?: string;
  };
}

export interface RentalProperty {
  type: string;
  street?: string;
  city?: string;
  state?: string;
}

export interface LeaseDetails {
  amount?: number;
  startDate?: string;
  endDate?: string;
}

export interface Operation {
  id: string;
  internalId?: string;
  status: TransactionStatus;
  collaborators?: Collaborator[];
  owner?: Owner;
  rentalProperty?: RentalProperty;
  leaseDetails?: LeaseDetails;
}

export interface StatusConfig {
  label: string;
  tailwindClass: string;
}

export interface OperationCardProps {
  operation: Operation;
  statusConfig: Record<TransactionStatus, StatusConfig>;
  propertyEnum: Record<string, string>;
  onDropdownAction: (
    key: string,
    operationId: string,
    collaborators?: Collaborator[],
    status?: TransactionStatus,
  ) => void;
  onDropdownActionEdit: (key: string, operationId: string) => void;
  onCollaboratorsChange?: (collaborators?: Collaborator[]) => void;
}
