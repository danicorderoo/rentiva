import { InputProps } from "@heroui/input";

import { Color } from "../../../@types";
import { AtButtonProps } from "../../atoms/AtButton";

export interface MlImagePickerProps
  extends Omit<InputProps, "color" | "ref" | "onChange"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
  onChange?: (file: File | null) => void;
  preview?: boolean;
  buttons?: {
    upload?: AtButtonProps;
    view?: AtButtonProps;
    delete?: AtButtonProps;
  };
  readonly?: boolean;
}
