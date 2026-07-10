import { Color } from "~/lib/@types";

export interface AtTypographicProps extends React.HTMLAttributes<HTMLElement> {
  level?:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "p"
    | "span"
    | "subtitle-1"
    | "text-1"
    | "text-1-semibold"
    | "button-1";
  colorSource?: "color" | "text-color";
  color?: `${Color}`;
}
