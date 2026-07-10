import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { Button } from "@heroui/button";
import { useNavigate } from "@remix-run/react";
import clsx from "clsx";

interface ButtonBackProps {
  className?: string;
  to?: string;
  onClick?: () => void;
}

export default function ButtonBack({
  className,
  to,
  onClick,
}: ButtonBackProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    } else {
      onClick?.();
    }
  };

  return (
    <Button
      onClick={handleClick}
      className={clsx(
        "items-center text-sm text-light-neutral1 font-semibold",
        "[&:hover]:bg-transparent [&:hover]:opacity-100",
        className
      )}
      variant="light"
    >
      <ChevronLeftIcon className="h-5 w-5 text-light-neutral5" />
      Volver
    </Button>
  );
}
