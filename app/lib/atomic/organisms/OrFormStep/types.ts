import { UseFormStepReturn } from "~/lib/hooks/useFormStep";
import { OrFormProps } from "../OrForm/types";
import { Color, } from "~/lib/@types";
import { AtButtonProps } from "../../atoms";



export interface OrFormStepProps {
  forms: Omit<OrFormProps, "form">[];
  control: UseFormStepReturn;
  enableControl?: boolean;
  color?: `${Color}`;
  enableControls?: boolean;
  buttons?: AtButtonProps[];
}