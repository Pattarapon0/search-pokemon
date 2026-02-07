"use client";

import { ApolloProvider } from "@apollo/client/react";
import { LocalStorageWrapper, persistCache } from "apollo3-cache-persist";
import { useEffect, useState } from "react";
import { pokemonApolloClient } from "@/src/lib/apollo/client";

export function PokemonApolloProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cacheReady, setCacheReady] = useState(false);

  useEffect(() => {
    let active = true;

    persistCache({
      cache: pokemonApolloClient.cache,
      storage: new LocalStorageWrapper(window.localStorage),
      key: "pokemon-apollo-cache",
      debounce: 300,
    })
      .catch(() => {
        // Keep app usable even if local persistence fails.
      })
      .finally(() => {
        if (active) setCacheReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!cacheReady) {
    return null;
  }

  return <ApolloProvider client={pokemonApolloClient}>{children}</ApolloProvider>;
}

