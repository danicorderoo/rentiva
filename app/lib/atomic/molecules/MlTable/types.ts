import { EnumType, Color } from "~/lib/@types";
import { AtChipProps } from "../../atoms";

type TableColumn<T> = {
  key: keyof T;
  label: string;
  render?: (item: T) => React.ReactNode;
};

export interface MlTableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  currentPage?: number;
  pageSize: number;
  totalItems: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  emptyContent?: React.ReactNode;
  headerColor?: EnumType<Color>;
  headerClassName?: string;
  bodyClassName?: string;
  bodyColor?: EnumType<Color>;
  radius?: AtChipProps["radius"];
  className?: string;
  showHeader?: boolean;
  isLoading?: boolean;
  onRowClick?: (item: T) => void;
}
