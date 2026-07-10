import { MlVerticalNav, MlHorizontalNav, MlButtonLink } from "../../molecules";
import {
  iconLogo,
  iconsTop,
  iconsBottom,
  LogoExpand,
} from "~/pages/dashboard/utils";
import { useLocation } from "@remix-run/react";
import { useMemo } from "react";
import { useLoginStore } from "~/store/loginStore";
import { AtLoader } from "../../atoms";

export interface TmDashboardProps {
  children?: React.ReactNode;
  marginRight?: string;
}

const TmDashboard = ({ children, marginRight }: TmDashboardProps) => {
  const { setRole, role } = useLoginStore();
  const location = useLocation();

  const activeItem = useMemo(() => {
    const item = location.pathname.split("/")[1];
    const allIcons = [...iconsTop, ...iconsBottom];

    const exactMatch = allIcons.find((icon) => location.pathname === icon.link);
    if (exactMatch) return exactMatch;

    const partialMatch = allIcons.find(
      (icon) => location.pathname.startsWith(icon.link) && icon.link !== "/",
    );

    if (item === "single") {
      return {
        icon: "material-symbols:business-center-outline-rounded",
        label: "Single",
        link: "/single",
      };
    }
    if (item === "cotizaciones") {
      return {
        icon: "material-symbols:calculate-outline-rounded",
        label: "Cotizaciones",
        link: "/cotizaciones",
      };
    }
    if (item === "notifications") {
      return {
        icon: "material-symbols:notifications-outline-rounded",
        label: "Notificaciones",
        link: "/notifications",
      };
    }

    return (
      partialMatch || {
        icon: "material-symbols:help-outline",
        label: "Unknown Page",
        link: "#",
      }
    );
  }, [location.pathname, iconsTop, iconsBottom]);

  if (!role) {
    return (
      <div className="flex justify-center items-center w-full">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <div className="flex bg-light-neutral8 w-full h-screen">
      <div className="flex pr-13 w-full h-screen">
        <div className="top-0 left-0 z-[1000] fixed">
          <MlVerticalNav
            mainIcon={iconLogo}
            mainIconExpand={LogoExpand}
            topItems={iconsTop}
            bottomItems={iconsBottom}
            mainIconLink="/dashboard"
          />
        </div>

        <div className="flex flex-col flex-1 ml-20 pt-5 pr-13 w-full h-full">
          <MlHorizontalNav icon={activeItem.icon} label={activeItem.label} />
          <main className="scrollbar-hidden flex-1 pr-13 pb-5 overflow-x-hidden overflow-y-auto">
            {children}
          </main>
          <MlButtonLink
            title="Contáctanos"
            link="https://wa.me/5491155551234"
          />
        </div>
      </div>
      <div className={`flex h-screen w-[48px] ${marginRight}`} />
    </div>
  );
};

export default TmDashboard;
