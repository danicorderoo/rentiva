import type { LinksFunction, MetaFunction } from "@remix-run/node";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigate,
} from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { ApolloClient, NormalizedCacheObject } from "@apollo/client/core";
import { useEffect, useState } from "react";
import { createApolloClient } from "~/service/apollo.client";
import { useAuthToken, useLocalStorage } from "./hooks/useLocalStorage";
import useInitApp from "./hooks/useInitApp";
import { ToastProvider, addToast } from "@heroui/toast";
import { HeroUIProvider } from "@heroui/system";
import tailwindHref from "~/tailwind.css?url";
import MobileBlocker from "~/components/MobileBlocker";

export const meta: MetaFunction = () => [
  { charset: "utf-8" },
  { title: "Rentiva — Garantías de renta (demo)" },
  { name: "viewport", content: "width=device-width,initial-scale=1" },
];

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: tailwindHref },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/favicon.svg" },
];

export default function App() {
  const [client, setClient] =
    useState<ApolloClient<NormalizedCacheObject> | null>(null);
  const [token] = useLocalStorage<string | undefined>("authToken", undefined);
  useInitApp();
  const { removeToken } = useAuthToken();
  const navigate = useNavigate();

  const handleTokenExpired = () => {
    removeToken();
    navigate("/auth/login");
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const newClient = createApolloClient(token || null, handleTokenExpired);
      setClient(newClient);
    }
  }, [token]);

  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <MobileBlocker />
        <HeroUIProvider>
          {client ? (
            <ApolloProvider client={client}>
              <ToastProvider placement="top-right" />
              <Outlet />
            </ApolloProvider>
          ) : null}
        </HeroUIProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
