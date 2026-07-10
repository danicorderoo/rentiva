import { Avatar, AvatarProps } from "@heroui/avatar";
import "~/tailwind.css";

import { Compound } from "../../utils/Compound";

import { Variants } from "./styles";
import { extendVariants } from "@heroui/system";
import { AvatarTheme } from "./theme";

export * from "./types";

const VariantAvatar = extendVariants(Avatar, {
  variants: {
    color: AvatarTheme,
  },
});

const AtAvatar = (props: AvatarProps) => {
  return <VariantAvatar {...props} />;
};

export default Compound(AtAvatar, Variants);
