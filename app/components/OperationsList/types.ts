import { OperationCardProps } from "../OperationCard/types";

export interface OperationsListProps
  extends Omit<OperationCardProps, "operation"> {
  operations: OperationCardProps["operation"][];
  className?: string;
}
