import { SelectProps } from "@heroui/select";

export interface MlSelectOption {
    label: string;
    key: string;
}

export interface MlSelectLabelProps extends Omit<SelectProps, "children"> {
    label: string;
    required?: boolean;
    helperText?: string;
    error?: string;
    options: MlSelectOption[];
    className?: string;
    placeholder?: string;
}
