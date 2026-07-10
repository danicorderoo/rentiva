import { Image, ImageProps } from '@heroui/image';
import '~/tailwind.css';

import { Compound } from '../../utils/Compound';

import { Variants } from './styles';
import { extendVariants } from '@heroui/system';
import { ImageTheme } from './theme';
export * from './types';

const VariantImage = extendVariants(Image, {
  variants: {
    color: ImageTheme,
  },
})



const AtImage = (props: ImageProps) => {
  return <VariantImage {...props} />;
};

export default Compound(AtImage, Variants);
