import { useState } from "react";
import { ChipNotificationsProps } from "~/components/ChipNotifications";
import TabsFilter from "~/components/TabsFilter";
import { AtTypographic } from "~/lib/atomic";
import { TmDashboard } from "~/lib/atomic/templates";
import { NotificationsDashboard } from "~/pages/dashboard/Sections";
import {
  ChipNotificationsItemsManager,
  simpleTabs1,
} from "~/pages/help/fakedata";
import { HelpSection, TutorialSection } from "~/pages/help/Sections";

export default function HelpLayout() {
  const notifications: ChipNotificationsProps[] = ChipNotificationsItemsManager;
  const [view, setView] = useState<string>("inmobiliaria");

  const handlePersonChange = (status: string) => {
    setView(status);
  };

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col my-[14px] w-full">
        <NotificationsDashboard chipNotifications={notifications} />
        <div className="flex justify-between items-center gap-4 my-[14px] px-[22px] w-full">
          <AtTypographic
            level="h1"
            className="font-bold text-[22px] text-light-neutral1"
          >
            {view === "ayuda" ? "Preguntas frecuentes" : "Rentiva Academy 👩‍🎓👨‍🎓"}
          </AtTypographic>
        </div>
        <div className="justify-start px-[22px] w-full">
          <TabsFilter
            elements={simpleTabs1}
            variant="bordered"
            onChangeTabs={handlePersonChange}
            radius="md"
            className="bg-Black"
          />
        </div>
        <div className="m-[22px]">
          {view === "ayuda" && <HelpSection />}
          {view === "recursos" && <TutorialSection />}
        </div>
      </div>
    </TmDashboard>
  );
}
