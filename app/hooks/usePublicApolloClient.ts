import { useEffect, useState } from "react";
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  NormalizedCacheObject,
} from "@apollo/client/index";
import { DEMO_MODE, createMockLink } from "~/mocks";

function getGraphQLEndpoint(): string {
  const endpoint = import.meta.env.VITE_GRAPHQL_API_URL;

  if (!endpoint) {
    throw new Error(
      "VITE_GRAPHQL_API_URL is not defined. Check your .env file and Remix setup.",
    );
  }
  return endpoint;
}

export function createPublicApolloClient(): ApolloClient<NormalizedCacheObject> {
  return new ApolloClient({
    ssrMode: typeof window === "undefined",
    // Las rutas públicas usan el mismo mock en modo demo: los envíos de los
    // formularios compartidos escriben en la misma demo DB.
    link: DEMO_MODE
      ? createMockLink()
      : new HttpLink({ uri: getGraphQLEndpoint() }),
    cache: new InMemoryCache(),
  });
}

export function usePublicApolloClient() {
  const [client, setClient] =
    useState<ApolloClient<NormalizedCacheObject> | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const newClient = createPublicApolloClient();
      setClient(newClient);
    }
  }, []);

  return client;
}
