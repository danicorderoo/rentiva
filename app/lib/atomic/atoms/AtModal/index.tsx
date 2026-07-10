import { Modal, ModalProps } from '@heroui/modal';
import '~/tailwind.css';

import { Compound } from '../../utils/Compound';

import { Variants } from './styles';
import { extendVariants } from '@heroui/system';
import { ModalTheme } from './theme';
export * from './types';

const VariantModal = extendVariants(Modal, {

})



const AtModal = (props: ModalProps) => {
  return <VariantModal {...props} />;
};

export default Compound(AtModal, Variants);
