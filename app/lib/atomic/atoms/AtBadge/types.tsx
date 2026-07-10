import { BadgeProps } from '@heroui/badge';

import { Color } from '../../../@types/colors';

export interface AtBadgeProps extends Omit<BadgeProps, 'color' | 'ref'> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
}
