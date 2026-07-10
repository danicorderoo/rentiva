import { Tab, Tabs, TabsProps } from "@heroui/tabs";
import { TabItem, TabsCustom, TabsNumberCustom } from "~/pages/clients/@types";

export interface TabsFilterProps extends Omit<TabsProps, "children"> {
  elements: TabsNumberCustom[] | TabsCustom[];
  onChangeTabs?: (selectedKey: string) => void;
  defaultSelectedKey?: string;
  variant?: "solid" | "underlined" | "light" | "bordered";
}

const TabsFilter = ({
  elements,
  onChangeTabs,
  defaultSelectedKey,
  variant,
  className,
  ...rest
}: TabsFilterProps) => {
  const handleSelectionChange = (key: React.Key) => {
    onChangeTabs?.(key.toString());
  };

  const isNumberTab = (tab: TabItem): tab is TabsNumberCustom =>
    (tab as TabsNumberCustom).number !== undefined;

  return (
    <div className="flex flex-wrap justify-start items-start gap-4">
      <Tabs
        aria-label="Tabs variants"
        variant={variant}
        selectedKey={defaultSelectedKey}
        onSelectionChange={handleSelectionChange}
        className={
          variant === "solid"
            ? "bg-blue-100 text-blue-800 rounded-md"
            : variant === "bordered"
            ? "text-light-neutral1 bg-light-neutral7 rounded-xl"
            : ""
        }
        {...rest}
      >
        {elements.map((el) => (
          <Tab
            key={el.key}
            title={
              <>
                {el.label ?? el.title}
                {isNumberTab(el) && ` (${el.number})`}
              </>
            }
          />
        ))}
      </Tabs>
    </div>
  );
};

export default TabsFilter;
