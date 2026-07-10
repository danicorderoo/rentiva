// @ts-nocheck

import { Meta } from '@storybook/react';
import React, { useEffect } from 'react';
import { Card, CardBody, CardHeader } from '@heroui/card';

import AtThemeSwitch from '../atoms/AtThemeSwitch';
import AtButton from '../atoms/AtButton';
import { Color, Radius } from '../../@types';

const getName = (name: string = '', key?: string) =>
  (name.split('/').pop() || name) + `${key ? `_${key}` : ''}`;

export function CompoundRender<T>(
  meta: Meta<T>,
  props: T,
  Styles: Record<string, T>,
): JSX.Element {
  const BaseComponent = meta.component as React.FC<unknown>;
  // @ts-ignore
  const [color, setColor] = React.useState<Color>(props.color);
  // @ts-ignore
  const [radius, setRadius] = React.useState<Radius>(props.radius);
  // @ts-ignore
  const [variant, setVariant] = React.useState<any>(props.variant);

  // @ts-ignore
  Styles.Default = {};
  // @ts-ignore
  meta.component['Default'] = BaseComponent;
  const keys = Object.keys(Styles) as Array<keyof typeof Styles>;
  // @ts-ignore
  const colors = React.useMemo(
    () => meta?.argTypes?.color?.options ?? [],
    meta,
  );
  // @ts-ignore
  const variants = React.useMemo(
    () => meta?.argTypes?.variant?.options ?? [],
    meta,
  );
  // @ts-ignore
  const radiuses = React.useMemo(
    () => meta?.argTypes?.radius?.options ?? [],
    meta,
  );

  useEffect(() => {
    // @ts-ignore
    setColor(props.color);
    // @ts-ignore
  }, [props?.color]);

  useEffect(() => {
    // @ts-ignore
    setRadius(props.radius);
    // @ts-ignore
  }, [props?.radius]);

  useEffect(() => {
    // @ts-ignore
    setVariant(props.variant);
    // @ts-ignore
  }, [props?.variant]);

  return (
    <div className="w-full">
      <AtThemeSwitch />
      <div className="flex gap-2 flex-wrap items-center mb-4">
        {!!colors.length &&
          colors.map((color) => {
            return (
              <div key={color} className="flex gap-2 items-center">
                <AtButton
                  isIconOnly
                  color={color}
                  size="sm"
                  onPress={() => setColor(color)}
                />
              </div>
            );
          })}
      </div>
      <div className="flex gap-2 flex-wrap items-center mb-4">
        {!!radiuses.length &&
          radiuses.map((radius) => {
            return (
              <div key={radius} className="flex gap-2 items-center">
                <AtButton
                  isIconOnly
                  color={color}
                  radius={radius}
                  size="sm"
                  onPress={() => setRadius(radius)}
                >
                  {radius}
                </AtButton>
              </div>
            );
          })}
      </div>
      <div className="flex gap-2 flex-wrap items-center mb-4">
        {!!variants.length &&
          variants.map((variant) => {
            return (
              <div key={variant} className="flex gap-2 items-center">
                <AtButton
                  color={color}
                  radius={radius}
                  size="sm"
                  variant={variant}
                  onPress={() => setVariant(variant)}
                >
                  {variant}
                </AtButton>
              </div>
            );
          })}
      </div>
      <div className="flex gap-2 flex-wrap">
        {keys.reverse().map((key) => {
          // @ts-ignore
          const Component = meta.component[key] as React.FC<unknown>;

          if (!Component) return null;

          return (
            <Card key={key} className="py-4">
              <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
                <h4 className="font-bold text-large">
                  {getName(meta.title, key)}
                </h4>
              </CardHeader>
              <CardBody className="overflow-visible py-2">
                <Component
                  key={key}
                  {...props}
                  color={color}
                  radius={radius}
                  variant={variant}
                />
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
