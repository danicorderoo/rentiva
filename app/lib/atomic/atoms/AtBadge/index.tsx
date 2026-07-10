import { Badge } from '@heroui/badge';
import { extendVariants } from '@heroui/system';
import "~/tailwind.css";

import { Compound } from '../../utils/Compound';

import { Variants } from './styles';
import { AtBadgeProps } from './types';
import { BadgeTheme } from './theme';
export * from './types';

const VariantBadge = extendVariants(Badge, {
  variants: {
    color: BadgeTheme,
  },
});

const AtBadge = (props: AtBadgeProps) => {
  return <VariantBadge {...props} />;
};


export default Compound(AtBadge, Variants);
