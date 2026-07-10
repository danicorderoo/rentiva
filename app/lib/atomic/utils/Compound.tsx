import React from 'react';

/**
 * Crea un componente con variantes (compound components) con tipado fuerte.
 * @param Component - Componente base (ej: Button)
 * @param variants - Objeto con variantes (ej: { Fade: { ...props }, Rainbow: { ...props } })
 * @returns Componente con variantes adjuntas como compound components
 */
export function Compound<
  T extends React.ComponentType<any>,
  V extends Record<string, Partial<React.ComponentProps<T>>>,
>(Component: T, variants: V): T & { [K in keyof V]: T } {
  const BaseComponent = Component as T & { [K in keyof V]: T };

  // Asignación dinámica de variantes
  (Object.keys(variants) as Array<keyof V>).forEach((variant) => {
    // @ts-ignore
    BaseComponent[variant] = ((props: React.ComponentProps<T>) => (
      // @ts-ignore
      <Component {...props} {...variants[variant]} />
    )) as T;
  });

  return BaseComponent;
}
