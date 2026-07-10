import { Link } from "@remix-run/react";
import { AtTypographic } from "~/lib/atomic";

export interface CardTutorialProps {
  title: string;
  text: string;
  color:
    | "text-light-fbPurple1"
    | "text-light-blue4"
    | "text-light-fbOrage2"
    | "text-light-aqua2";
}

const CardTutorial = ({ title, text, color }: CardTutorialProps) => {
  return (
    <div className="p-5 border border-light-blue7 rounded-lg max-w-[285px]">
      <AtTypographic level="p" className={`${color}`}>{title}</AtTypographic>
      <AtTypographic level="span" color="neutral1">{text}</AtTypographic>
      <div className="flex justify-end items-end pt-4 w-full">
        <Link to={"/"} className="flex items-center gap-2 pr-3">
          <AtTypographic level="p" color="blue1" className="hover:underline">
            Leer más
          </AtTypographic>
        </Link>
      </div>
    </div>
  );
};

export default CardTutorial;
