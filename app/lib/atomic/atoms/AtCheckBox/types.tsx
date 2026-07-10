import { CheckboxProps } from '@heroui/checkbox';

import { Color } from '../../../@types/colors';

export interface AtCheckBoxProps extends Omit<CheckboxProps, 'color' | 'ref'> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<any, string | React.JSXElementConstructor<any>>
  >;
  label?: string;
}
