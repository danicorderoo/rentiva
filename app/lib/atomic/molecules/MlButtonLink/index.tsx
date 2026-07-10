import { Button } from "@heroui/button";
import { MlButtonLinkProps } from "./types";
export * from "./types";

const MlButtonLink = ({ link, title }: MlButtonLinkProps) => {
  return (
    <div className="fixed right-[-48px] top-1/2 -translate-y-1/2 -rotate-90 z-50">
      <a href={link} target="_blank" rel="noopener noreferrer">
        <Button
          className="bg-light-blue1 text-white font-bold rounded-b-none px-6 py-2 shadow-lg hover:bg-blue-600"
          color="primary"
          variant="solid"
        >
          {title}
        </Button>
      </a>
    </div>
  );
};

export default MlButtonLink;
