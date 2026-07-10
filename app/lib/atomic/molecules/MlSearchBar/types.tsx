import { AtButtonProps, AtInputProps } from "../../atoms";
import { AtIconProps } from "../../atoms/AtIcon/types";

interface AtIconButtonProps extends AtButtonProps {
    icon: AtIconProps;
}

export interface MlSearchBarProps extends AtInputProps {
    buttons?: AtButtonProps[];
    iconButtons?: AtIconButtonProps[];
}

