import OperationCard from "../OperationCard";
import { OperationsListProps } from "./types";

const OperationsList = ({
  operations,
  statusConfig,
  propertyEnum,
  onDropdownAction,
  onDropdownActionEdit,
  onCollaboratorsChange,
  className = "flex flex-wrap gap-4",
}: OperationsListProps) => {
  return (
    <div className={className}>
      {operations?.map((operation, index) => (
        <OperationCard
          key={operation.id || index}
          operation={operation}
          statusConfig={statusConfig}
          propertyEnum={propertyEnum}
          onDropdownAction={onDropdownAction}
          onDropdownActionEdit={onDropdownActionEdit}
          onCollaboratorsChange={onCollaboratorsChange}
        />
      ))}
    </div>
  );
};

export default OperationsList;
