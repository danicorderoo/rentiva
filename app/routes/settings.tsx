import { useMemo, useEffect } from "react";
import { TabsFilter } from "~/components";

import { AtButton, AtIcon, AtLoader, AtTypographic } from "~/lib/atomic";
import { TmDashboard } from "~/lib/atomic/templates";
import { NotificationsDashboard } from "~/pages/dashboard/Sections";
import {
  AccountSection,
  AccountEdit,
  RealStateEdit,
  RealStateSection,
} from "~/pages/settings/Sections";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";
import { TypeRole, useLoginStore } from "~/store/loginStore";
import { useDashboardStore } from "~/store/dashboardStore";
import { useIsClient } from "~/hooks";

export default function SettingsLayout() {
  const isClient = useIsClient();
  const { role } = useLoginStore();
  const { setBreadcrumbs } = useDashboardStore();

  // Establecer migas de pan de configuración al cargar
  useEffect(() => {
    setBreadcrumbs([
      { label: "Configuración", href: "/settings", isCurrent: true },
    ]);
  }, [setBreadcrumbs]);

  // Siempre llamar hooks - React requiere que los hooks se llamen en el mismo orden
  const settings = useSettingsPage();

  const notifications = settings?.ChipNotifications || [];

  const renderedComponent = useMemo(() => {
    if (!isClient) return null;

    if (!settings.view && role === TypeRole.OWNER) {
      return settings.edit ? (
        <RealStateEdit settings={settings} />
      ) : (
        <RealStateSection />
      );
    } else {
      return settings.edit ? (
        <AccountEdit settings={settings} />
      ) : (
        <AccountSection />
      );
    }

    return null;
  }, [settings, role, isClient]);

  if (!isClient) {
    return (
      <TmDashboard marginRight="w-[48px]">
        <div className="flex justify-center items-center h-screen">
          <AtLoader variant="plus-icon" size="lg" color="blue1" />
        </div>
      </TmDashboard>
    );
  }

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col my-[14px] w-full">
        <NotificationsDashboard chipNotifications={notifications} />
        <div className="flex justify-between items-center gap-4 my-[14px] px-[22px] w-full">
          <AtTypographic
            level="h1"
            className="font-bold text-[22px] text-light-neutral1"
          >
            Información de la {settings.view ? "inmobiliaria" : "cuenta"}
          </AtTypographic>
          <AtButton
            size="lg"
            className="bg-light-blue4 rounded-lg text-light-neutral9 text-sm"
            onClick={
              !settings.edit ? settings.togleEdit : settings.handleClickSave
            }
            isLoading={settings.loadingUpdateWorkspace}
          >
            <AtIcon
              name={
                settings.edit
                  ? "material-symbols:save-outline-rounded"
                  : "material-symbols:edit-square-outline-rounded"
              }
              size={19}
              color="neutral6"
            />

            {settings.edit ? "Guardar cambios" : "Editar datos"}
          </AtButton>
        </div>
        {!(
          role === TypeRole.MANAGER ||
          role === TypeRole.ADVISER ||
          role === TypeRole.INDEPENDENT ||
          role === TypeRole.EXECUTIVE ||
          role === TypeRole.ADMIN
        ) && (
          <div className="justify-start px-[22px] w-full">
            <TabsFilter
              elements={
                role === TypeRole.OWNER
                  ? settings?.simpleTabsOwner
                  : settings?.simpleTabsOthers
              }
              variant="bordered"
              onChangeTabs={settings.togleView}
              radius="md"
              className="bg-Black"
              isDisabled={settings.edit}
            />
          </div>
        )}
        <div className="m-[22px]">
          <div className="relative">{renderedComponent}</div>
        </div>
      </div>
    </TmDashboard>
  );
}
