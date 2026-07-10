import { AtButtonProps } from './types';

const Fade: AtButtonProps = {
  disableRipple: true,
  className:
    "text-dark relative overflow-visible rounded-full hover:-translate-y-1 px-12 shadow-xl bg-background/30 after:content-[''] after:absolute after:rounded-full after:inset-0 after:bg-background/40 after:z-[-1] after:transition after:!duration-500 hover:after:scale-150 hover:after:opacity-0",
  size: 'lg',
};

const Rainbow: AtButtonProps = {
  className:
    'bg-gradient-to-tr from-pink-500 to-yellow-500 text-white shadow-lg',
};

export const Styles = {
  Fade,
  Rainbow,
};
