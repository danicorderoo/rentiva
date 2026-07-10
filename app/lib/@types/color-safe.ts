import { Color } from "./colors";

/**
 * SafeList contains all color-related Tailwind CSS class names
 * that should be preserved during CSS purging.
 * This ensures that dynamically constructed class names using Color enum
 * will always be available in the final CSS bundle.
 * 
 * Used in tailwind.config.ts safelist configuration.
 */

export const SafeList = Object.values(Color).reduce((acc, current) => {
    acc.push(`bg-light-${current}`);
    acc.push(`dark:bg-dark-${current}`);
    acc.push(`bg-${current}`);
    acc.push(`dark:bg-${current}`);

    acc.push(`hover:bg-hoverLight-${current}`);
    acc.push(`dark:hover:bg-hoverDark-${current}`);

    acc.push(`border-${current}`);
    acc.push(`dark:border-${current}`);
    acc.push(`border-light-${current}`);
    acc.push(`dark:border-dark-${current}`);

    acc.push(`ring-${current}`);
    acc.push(`dark:ring-${current}`);
    acc.push(`ring-light-${current}`);
    acc.push(`dark:ring-dark-${current}`);

    acc.push(`shadow-${current}`);
    acc.push(`dark:shadow-${current}`);
    acc.push(`shadow-light-${current}`);
    acc.push(`dark:shadow-dark-${current}`);

    acc.push(`text-textLight-${current}`);
    acc.push(`dark:text-textDark-${current}`);


    acc.push(`text-${current}`);
    acc.push(`dark:text-${current}`);
    acc.push(`text-light-${current}`);
    acc.push(`dark:text-dark-${current}`);

    acc.push(`blurred-${current}`);
    acc.push(`wrapper-${current}`);
    acc.push(`zoomed-wrapper-${current}`);

    return acc;
}, [] as string[]);