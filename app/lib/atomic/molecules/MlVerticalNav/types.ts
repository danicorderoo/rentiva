export interface NavItem {
  icon: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  isIconOnly?: boolean;
  key?: string;
  link: string;
  allowedRoles?: string[];
  activePaths?: string[];
}

export interface MlVerticalNavProps {
  mainIcon: string;
  mainIconExpand?: string;
  mainIconLink?: string;
  topItems?: NavItem[];
  bottomItems?: NavItem[];
}
