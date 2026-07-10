import { Checkbox } from '@heroui/checkbox';
import { extendVariants } from '@heroui/system';

import "~/tailwind.css";

import { Compound } from '../../utils/Compound';

import { AtCheckBoxProps } from './types';
import { Styles } from './styles';
import { CheckboxTheme } from './theme';
export * from './types';

export const VariantCheckbox = extendVariants(Checkbox, {
  variants: {
    color: CheckboxTheme,
  },
});

const AtCheckBox = (props: AtCheckBoxProps) => {
  return (
    <VariantCheckbox {...props} >{props.children ?? props.label}</VariantCheckbox>
  );
};

export default Compound(AtCheckBox, Styles);
