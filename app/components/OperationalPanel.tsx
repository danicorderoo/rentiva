import { ScrollShadow } from "@heroui/scroll-shadow";
import TabsFilter from "./TabsFilter";
import { MlSearchBar } from "~/lib/atomic/molecules";
import { TabsCustom } from "~/pages/clients/@types";
import { useState } from "react";
import CardListIcon, { InfoCardProps } from "./CardListIcon";
import { Persons } from "~/pages/singles/@types";

interface OperationPanelProps {
  tabsData: TabsCustom[];
  onTabChange: (status: Persons) => void;
  data: InfoCardProps[];
}

const OperationPanel: React.FC<OperationPanelProps> = ({
  tabsData,
  onTabChange,
  data,
}) => {
  const [modeList, setModeList] = useState<"table" | "cards">("table");

  const handleTabChange = (selectedKey: string) => {
    // Convertir el string a tipo Persons
    if (selectedKey === "persona-fisica" || selectedKey === "persona-moral") {
      onTabChange(selectedKey as Persons);
    }
  };

  return (
    <div className="flex flex-col gap-2 bg-white p-5 rounded-lg">
      <TabsFilter
        elements={tabsData}
        variant="bordered"
        onChangeTabs={handleTabChange}
        radius="md"
        className="bg-Black"
      />
      <div>
        <MlSearchBar
          buttons={[
            {
              children: "Filtros",
              color: "neutral1",
              variant: "ghost",
              onClick: () => {},
            },
            {
              children: "Nueva operación",
              color: "blue1",
              variant: "solid",
              onClick: () => {},
            },
          ]}
          iconButtons={[
            {
              icon: {
                name: "material-symbols:format-list-bulleted-rounded",
                library: "iconify",
                variant: "outline",
                color: "blue1",
              },
              color: "blue1",
              variant: "ghost",
              onClick: () => {
                setModeList("table");
              },
            },
            {
              icon: {
                name: "material-symbols:grid-view-outline-rounded",
                library: "iconify",
                variant: "outline",
                color: "blue1",
              },
              color: "blue1",
              variant: "ghost",
              onClick: () => {
                setModeList("cards");
              },
            },
          ]}
        />
        <ScrollShadow className="max-h-40">
          {data.map((item) => {
            return (
              <CardListIcon
                icon={item.icon}
                title={item.title}
                chips={item.chips}
                type={item.type}
                description={item.description}
                className="mb-2"
              />
            );
          })}
        </ScrollShadow>
      </div>
    </div>
  );
};

export default OperationPanel;
