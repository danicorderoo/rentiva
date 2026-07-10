
import { RadioProps } from '@heroui/radio';
import { Color } from '../../../@types/colors';

export interface AtRadioProps extends Omit<RadioProps, 'color' | 'ref'> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<any, string | React.JSXElementConstructor<any>>
  >;
  label?: string;
}
