import { AtTooltipProps } from "../../atoms/AtTooltip";
import { AtTypographicProps } from "../../atoms/AtTypographic/types";


export interface MlLabeledProps {
    className?: string;
    label?: AtTypographicProps;
    name?: string;
    required?: boolean;
    tooltip?: AtTooltipProps;
    children?: React.ReactNode;
    error?: boolean;
    errorLabel?: AtTypographicProps;
    description?: AtTypographicProps;
    readOnly?: boolean;
}