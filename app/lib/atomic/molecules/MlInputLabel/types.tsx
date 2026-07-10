import { AtTooltipProps, AtInputProps } from "@/atomic/atoms";


export interface MlInputLabelProps extends AtInputProps {
    label: string;
    required?: boolean;
    helperText?: string;
    error?: boolean;
    errorMessage?: string;
    tooltip?: AtTooltipProps;
}
