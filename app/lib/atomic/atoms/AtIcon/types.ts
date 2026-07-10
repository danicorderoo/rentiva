import * as OutlineIcons from "@heroicons/react/24/outline";
import * as SolidIcons from "@heroicons/react/24/solid";
import { Color } from "~/lib/@types";

type Librarys = "heroicons" | "iconify";

// Define Material icons variants
type MaterialIconVariants = "light";
type MaterialIcons = `mdi:${string}` | `mdi-${MaterialIconVariants}:${string}`;

type FontAwesomeIcons = `fa-${"solid" | "regular" | "brands"}:${string}`;
type HeroIcons = `heroicons-${"outline" | "solid"}:${string}`;

type CommonIconifyIcons = MaterialIcons | FontAwesomeIcons | HeroIcons | string;
export interface AtIconBase {
  name: string;
  library?: Librarys;
  variant?: "outline" | "solid";
  size?: number;
  color?: `${Color}`;
  className?: string;
  style?: React.CSSProperties;
  onClick?: (event: React.MouseEvent<SVGSVGElement>) => void;
  onMouseEnter?: (event: React.MouseEvent<SVGSVGElement>) => void;
  onMouseLeave?: (event: React.MouseEvent<SVGSVGElement>) => void;
  fontWeight?: string;
  colorSource?: "color" | "text-color";
}

interface AtHerouiIcons extends AtIconBase {
  name: keyof typeof OutlineIcons | keyof typeof SolidIcons;
  library?: "heroicons";
}

interface AtIconifyIcons extends AtIconBase {
  name: CommonIconifyIcons;
  library?: "iconify";
}

export type AtIconProps = AtIconifyIcons | AtHerouiIcons;
