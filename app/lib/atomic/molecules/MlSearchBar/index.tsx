import React from "react";

import { AtButton, AtButtonProps, AtInput } from "../../atoms";
import AtIcon, { AtIconProps } from "../../atoms/AtIcon";
import { MlSearchBarProps } from "./types";
import { Button } from "@heroui/button";
export * from "./types";

const ColorSourceButtonVariants: Record<
  AtButtonProps["variant"],
  AtIconProps["colorSource"]
> = {
  bordered: "color",
  faded: "text-color",
  flat: "color",
  ghost: "text-color",
  light: "color",
  shadow: "text-color",
  solid: "text-color",
};

const MlSearchBar: React.FC<MlSearchBarProps> = ({
  buttons = [],
  iconButtons = [],
  className = "",
  style,
  color = "neutral5",
  ...inputProps
}: MlSearchBarProps) => {
  return (
    <div
      className={`flex items-center w-full gap-3 rounded-lg ${className}`}
      style={style}
    >
      <div className="bg-light-neutral9 flex-grow flex items-center gap-2 rounded-lg">
        <AtInput
          {...inputProps}
          color={color}
          className="flex-grow h-full rounded-lg bg-light-neutral9 outline-none border-light-neutral9"
          style={{ margin: 0 }}
          startContent={
            <AtIcon name="MagnifyingGlassIcon" library="heroicons" />
          }
          variant="bordered"
        />
      </div>

      {iconButtons.length > 0 && (
        <div className="bg-white rounded-md p-1 flex gap-1">
          {iconButtons.map(({ icon, ...action }, index) => {
            return (
              <AtButton
                key={`icon-action-${index}`}
                {...action}
                color={action.color || color}
                variant={action.variant || "solid"}
                isIconOnly={true}
                className={` transition-colors`}
                aria-label={action["aria-label"] || icon.name}
                radius="sm"
                size="sm"
              >
                <div className={`  `} key={`icon-action-${index}`}>
                  <AtIcon
                    className={`${
                      action.variant === "bordered"
                        ? "text-light-neutral9 rounded-lg"
                        : "text-light-neutral5"
                    } m-1`}
                    {...icon}
                    color={icon.color || color}
                    colorSource={
                      ColorSourceButtonVariants[action.variant || "solid"]
                    }
                  />
                </div>
              </AtButton>
            );
          })}
        </div>
      )}

      {buttons.length > 0 && iconButtons.length > 0 && (
        <div className="h-6 w-px bg-gray-300 mx-1" />
      )}

      {buttons.map((button, index) => {
        const isIconOnly = !button.children && !!button.isIconOnly;

        return (
          <Button
            key={`button-${index}`}
            {...button}
            color={button.color || color}
            className={`
        ${isIconOnly ? "p-2 " : "px-4 py-2"}
        ${
          button.variant === "solid"
            ? "bg-light-blue4 hover:bg-light-blue4 text-light-neutral9"
            : "bg-light-neutral9 text-light-neutral1"
        }
        transition-colors
        flex items-center gap-2
      `}
            isIconOnly={isIconOnly}
          >
            {button && <AtIcon {...button.icon} />}
            {!isIconOnly && button.children}
          </Button>
        );
      })}
    </div>
  );
};

export default MlSearchBar;
