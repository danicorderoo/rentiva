export interface Option {
  id: string;
  name: string;
}

export interface MlComboProps {
  placeholder?: string;
  selected: Option | null;
  filteredItems: Option[] | null;
  setSelected: (item: Option | null) => void;
  setQuery: (query: string) => void;
  searchQuery: string;
  label?: string;
  required?: boolean;
  className?: string;
  disabled?: boolean;
  noExistsMenssage?: string;
}
