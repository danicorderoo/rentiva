import type { MetaFunction } from "@remix-run/node";
import { useNavigate } from "@remix-run/react";
import { useEffect } from "react";
import { AtLoader } from "~/lib/atomic";

export const meta: MetaFunction = () => {
  return [
    { title: "Rentiva — Garantías de renta (demo)" },
    {
      name: "description",
      content:
        "Demo de portafolio: plataforma de garantías de renta con datos ficticios.",
    },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
  ];
};

export default function Index() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/auth/login");
  };

  useEffect(() => {
    handleLogin();
  }, []);

  return (
    <div className="flex justify-center items-center w-full h-screen">
      <AtLoader variant="plus-icon" size="3xl" color="blue4" />
    </div>
  );
}
