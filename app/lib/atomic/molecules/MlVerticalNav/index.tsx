import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tooltip } from "@heroui/tooltip";

import { useNavigate, useLocation } from "@remix-run/react";
import { useLoginStore } from "~/store/loginStore";
import { MlVerticalNavProps, NavItem } from "./types";
import { AtButton, AtIcon } from "../../atoms";

export * from "./types";

const MlVerticalNav = ({
  mainIcon,
  mainIconExpand,
  topItems = [],
  bottomItems = [],
  mainIconLink = "/",
}: MlVerticalNavProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { role } = useLoginStore();

  const Items = useMemo(() => {
    if (!role) return [];
    return topItems.filter((item) => item.allowedRoles?.includes(role));
  }, [role]);

  const toggleSidebar = () => setIsExpanded(!isExpanded);
  const navigate = useNavigate();
  const location = useLocation();

  const isItemActive = (item: NavItem) => {
    if (item.activePaths?.length) {
      return item.activePaths.some((path) => location.pathname === path);
    }
    return location.pathname.startsWith(item.link);
  };

  // Variantes de animación
  const sidebarVariants = {
    collapsed: { width: 80 },
    expanded: { width: 256 },
  };

  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.nav
      initial="collapsed"
      animate={isExpanded ? "expanded" : "collapsed"}
      variants={sidebarVariants}
      className="top-0 left-0 sticky flex flex-col items-center bg-light-neutral9 py-6 border-divider h-screen overflow-hidden"
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <motion.div
        className="mb-24 h-10 cursor-pointer"
        onClick={() => navigate(mainIconLink)}
        whileHover={{ scale: 1.05 }}
      >
        <AnimatePresence mode="wait">
          {isExpanded && mainIconExpand ? (
            <motion.img
              key="expanded-logo"
              src={mainIconExpand}
              alt="Logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="mt-4"
              style={{ width: 120 }}
            />
          ) : (
            <motion.img
              key="collapsed-logo"
              src={mainIcon}
              alt="Logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              style={{ width: 48 }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex flex-col items-start gap-2 px-2 w-full">
        {Items.map((item, index) => (
          <Tooltip
            key={index}
            content={item.label}
            placement="right"
            delay={1000}
            isDisabled={isExpanded}
          >
          <motion.div
            className={`flex gap-3 items-center cursor-pointer rounded-lg px-4 py-2 w-full transition-colors duration-200 ${
              isItemActive(item)
                ? "bg-light-blue8"
                : "bg-transparent hover:bg-blue-100/10"
            }`}
            onClick={() => navigate(item.link)}
          >
            <AtButton
              isIconOnly
              variant="solid"
              className={`relative ${
                isItemActive(item) ? "bg-light-blue1" : "bg-light-neutral6"
              }`}
              aria-label={item.label}
              radius="full"
              size="sm"
              onClick={() => navigate(item.link)}
            >
              <AtIcon
                onClick={() => navigate(item.link)}
                name={item.icon}
                size={24}
                color="neutral9"
              />
            </AtButton>

            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  className="font-medium text-light-none5 text-sm whitespace-nowrap"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={textVariants}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
          </Tooltip>
        ))}
      </div>

      <div className="flex-grow" />

      <div className="flex flex-col items-start gap-2 px-2 w-full">
        {bottomItems.map((item, index) => (
          <Tooltip
            key={index}
            content={item.label}
            placement="right"
            delay={1000}
            isDisabled={isExpanded}
          >
          <motion.div
            className={`flex gap-3 items-center cursor-pointer rounded-lg px-4 py-2 w-full transition-colors duration-200 ${
              isItemActive(item)
                ? "bg-light-blue8"
                : "bg-transparent hover:bg-blue-100/10"
            }`}
            onClick={() => item.link && navigate(item.link)}
          >
            <AtButton
              onClick={() => item.link && navigate(item.link)}
              isIconOnly
              variant={item.isIconOnly ? "light" : "solid"}
              className={`relative ${
                item.isIconOnly
                  ? "bg-transparent"
                  : isItemActive(item)
                  ? "bg-light-blue1"
                  : "bg-light-neutral6"
              }`}
              aria-label={item.label}
              radius="full"
              size="sm"
            >
              <AtIcon
                onClick={() => item.link && navigate(item.link)}
                name={item.icon}
                size={24}
                color="neutral9"
              />
            </AtButton>

            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  className="font-medium text-light-none5 text-sm whitespace-nowrap"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={textVariants}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
          </Tooltip>
        ))}

        <motion.div
          className="flex items-center gap-3 hover:bg-blue-100/10 px-4 py-2 rounded-lg w-full transition-colors duration-200 cursor-pointer"
          onClick={toggleSidebar}
        >
          <AtButton
            isIconOnly
            variant="light"
            className="relative bg-transparent"
            aria-label="Toggle sidebar"
            radius="full"
            size="sm"
            onClick={toggleSidebar}
          >
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <AtIcon
                onClick={toggleSidebar}
                name="material-symbols:arrow-circle-right-outline-rounded"
                size={32}
                color="neutral5"
              />
            </motion.div>
          </AtButton>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default MlVerticalNav;
