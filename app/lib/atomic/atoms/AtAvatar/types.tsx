import { AvatarProps } from '@heroui/avatar';

import { Color } from '../../../@types';

export interface AtAvatarProps extends Omit<AvatarProps, 'color' | 'ref'> {
    color?: `${Color}`;
    ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>> | undefined;
}
