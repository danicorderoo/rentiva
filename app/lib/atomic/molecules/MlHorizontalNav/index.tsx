import { Avatar } from "@heroui/avatar";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem } from "@heroui/navbar";
import { Icon } from "@iconify/react";
import { MlHorizontalNavProps } from "./types";
import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { useEffect } from "react";
import { useDashboardStore } from "~/store/dashboardStore";
import { useNavigate } from "@remix-run/react";

import { AnimatePresence, motion } from "framer-motion";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";
import { useLogout } from "~/hooks/useLogout";
import NotificationsDropdown from "~/components/NotificationsDropdown/NotificationsDropdown";

export * from "./types";

const MlHorizontalNav = ({ icon, label }: MlHorizontalNavProps) => {
  const { logout } = useLogout();
  const { user } = useSettingsPage();
  const { breadcrumbs, updateLastBreadcrumb } = useDashboardStore();
  const navigate = useNavigate();

  useEffect(() => {
    updateLastBreadcrumb({
      label,
      isCurrent: true,
    });
  }, []);

  return (
    <div className="top-0 left-0 sticky flex px-5 w-full">
      <Navbar
        maxWidth="full"
        className="top-5 left-5 sticky bg-light-neutral9 p-7 px-0 rounded-lg h-[20px]"
      >
        <NavbarContent justify="start" className="w-2/3">
          <NavbarBrand>
            <div className="flex items-center gap-2">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Icon
                  icon={icon}
                  className="text-light-blue4 text-xl"
                  width="24"
                  height="24"
                />
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={breadcrumbs.length}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                  className="ml-2"
                >
                  <Breadcrumbs>
                    {breadcrumbs?.length > 1 ? (
                      breadcrumbs.map((crumb, index) => (
                        <BreadcrumbItem key={index} href={crumb.href}>
                          <p
                            className={
                              crumb.isCurrent
                                ? "text-light-blue1 font-semibold"
                                : "text-light-neutral5 font-semibold"
                            }
                          >
                            {crumb.label}
                          </p>
                        </BreadcrumbItem>
                      ))
                    ) : (
                      <BreadcrumbItem>
                        <p className="font-semibold text-light-blue1">
                          {label}
                        </p>
                      </BreadcrumbItem>
                    )}
                  </Breadcrumbs>
                </motion.div>
              </AnimatePresence>
            </div>
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent justify="end" className="w-1/3">
          <NavbarItem>
            <p className="font-semibold text-light-neutral1 text-base">
              {user?.name} {user?.surename}
            </p>
          </NavbarItem>
          <NavbarItem>
            <Dropdown>
              <DropdownTrigger>
                <div className="flex items-center gap-4">
                  <Avatar
                    isBordered
                    as="button"
                    className="transition-transform"
                    src={user?.photo}
                    alt={user?.name}
                    size="sm"
                  />
                  <Icon
                    icon="material-symbols:keyboard-arrow-down-rounded"
                    className="text-xl cursor-pointer"
                  />
                </div>
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions">
                <DropdownItem
                  key="dashboard"
                  onClick={() => navigate("/dashboard")}
                  className="hover:bg-light-neutral7 py-2 font-semibold text-light-neutral4 hover:text-light-blue1 !important"
                >
                  Inmobiliaria
                </DropdownItem>
                <DropdownItem
                  key="settings"
                  onClick={() => navigate("/settings")}
                  className="hover:bg-light-neutral7 py-2 font-semibold text-light-neutral4 hover:text-light-blue1 !important"
                >
                  Mi Cuenta
                </DropdownItem>
                <DropdownItem
                  key="logout"
                  onClick={logout}
                  className="hover:bg-light-neutral7 py-2 font-semibold text-light-neutral4 hover:text-light-blue1 !important"
                >
                  Cerrar sesión
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
          <NavbarItem className="mr-4">
            <NotificationsDropdown />
          </NavbarItem>
        </NavbarContent>
      </Navbar>
    </div>
  );
};

export default MlHorizontalNav;
