import { InputProps } from "@heroui/input";
import { Color } from "../../../@types";
import { AtButtonProps } from "../../atoms/AtButton";

export type FileType = "image" | "document" | "both";

export interface MlFilePickerProps
  extends Omit<InputProps, "color" | "ref" | "onChange"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
  onChange?: (file: File | null) => void;
  preview?: boolean;
  fileType?: FileType;
  accept?: string;
  buttons?: {
    upload?: AtButtonProps;
    view?: AtButtonProps;
    delete?: AtButtonProps;
  };
  readonly?: boolean;
  uploadKey?: string;
  onFileSelect?: (key: string, file: File) => void;
}
