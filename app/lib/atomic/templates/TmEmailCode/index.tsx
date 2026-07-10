import { motion } from "framer-motion";

interface TmEmailCodeProps {
  logo?: string;
  fragmentBody?: React.ReactNode;
  fragmentButtons?: React.ReactNode;
  fragmentFooter?: React.ReactNode;
  illustration?: string;
}

const TmEmailCode = ({
  logo,
  fragmentBody,
  fragmentButtons,
  fragmentFooter,
  illustration,
}: TmEmailCodeProps) => {
  return (
    <div className="flex flex-col justify-center items-center bg-light-neutral9 w-full">
      <div className="flex flex-col justify-start items-start">
        {logo && (
          <motion.img
            src={logo}
            alt="Logo"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="mt-4"
            style={{ width: 120, height: 120, objectFit: "contain" }}
          />
        )}
        {fragmentBody}
        {fragmentButtons}
        {fragmentFooter}
      </div>
      <img
        className="right-32 bottom-0 fixed pointer-events-none select-none"
        src={illustration}
        alt=""
      />
    </div>
  );
};

export default TmEmailCode;
