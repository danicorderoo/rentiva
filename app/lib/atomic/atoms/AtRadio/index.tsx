import { Radio } from '@heroui/radio';
import { extendVariants } from '@heroui/system';

import "~/tailwind.css";

import { Compound } from '../../utils/Compound';

import { AtRadioProps } from './types';
import { Styles } from './styles';
import { RadioTheme } from './theme';
export * from './types';

export const VariantRadio = extendVariants(Radio, {
  variants: {
    color: RadioTheme,
  },
});

const AtRadio = (props: AtRadioProps) => {
  return (
    <VariantRadio {...props} >{props.children ?? props.label}</VariantRadio>
  );
};

export default Compound(AtRadio, Styles);
