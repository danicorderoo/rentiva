import { ImageProps } from '@heroui/image';

import { Color } from '../../../@types';

export interface AtImageProps extends Omit<ImageProps, 'color' | 'ref'> {
    color?: `${Color}`;
    ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>> | undefined;
}
