import { Color, EnumType } from "~/lib/@types";

export interface AtInputRulesProps {
    value: string;
    successColor?: EnumType<Color>;
    errorColor?: EnumType<Color>;
    rules: {
        label: string;
        validator: (value: string) => boolean;
    }[];
    isError?: (error: boolean) => void;
}