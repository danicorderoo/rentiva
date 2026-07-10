import { AtInputProps,AtInputRulesProps } from "../../atoms";

export type MlValidationInputProps = AtInputProps & AtInputRulesProps & {
    containerClassName?: string,
    inputWrapperClassName?: string,
}