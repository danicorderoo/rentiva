import { ModalProps } from '@heroui/modal';

import { Color } from '../../../@types';

export interface AtModalProps extends Omit<ModalProps, 'color' | 'ref'> {
    color?: `${Color}`;
    ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>> | undefined;
}
