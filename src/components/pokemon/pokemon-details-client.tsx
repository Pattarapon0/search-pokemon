"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useApolloClient, useQuery } from "@apollo/client/react";
import { PokemonAttacksSection } from "@/src/components/pokemon/pokemon-attacks-section";
import { PokemonEvolutionsSection } from "@/src/components/pokemon/pokemon-evolutions-section";
import { PokemonSummarySection } from "@/src/components/pokemon/pokemon-summary-section";
import { GET_POKEMON_BY_NAME } from "@/src/lib/graphql-queries";
import { normalizePokemonData } from "@/src/lib/normalize-pokemon-data";
import type { Pokemon } from "@/src/types/pokemon";
import { PokemonDetailsSkeleton } from "@/src/ui/pokemon-details-skeleton";
import { PokemonStateCard } from "@/src/ui/pokemon-state-card";

type QueryData = {
  pokemon: Pokemon | null;
};

type QueryVars = {
  name: string;
};

export function PokemonDetailsClient({
  name,
  onSelectPokemon,
}: {
  name: string;
  onSelectPokemon: (name: string) => void;
}) {
  const client = useApolloClient();
  const prefetchedNamesRef = useRef<Set<string>>(new Set());
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator === "undefined" ? false : !navigator.onLine,
  );

  const { data, loading, error } = useQuery<QueryData, QueryVars>(
    GET_POKEMON_BY_NAME,
    {
      variables: { name },
      fetchPolicy: isOffline ? "cache-only" : "cache-and-network",
      nextFetchPolicy: "cache-first",
      returnPartialData: true,
      errorPolicy: "all",
    },
  );

  const pokemon = normalizePokemonData(data?.pokemon ?? null);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOffline(!window.navigator.onLine);
    updateOnlineStatus();
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);

  const prefetchPokemon = useCallback(
    (targetName: string) => {
      if (isOffline) return;

      const normalized = targetName.trim().toLowerCase();
      if (!normalized || prefetchedNamesRef.current.has(normalized)) {
        return;
      }

      prefetchedNamesRef.current.add(normalized);

      client
        .query<QueryData, QueryVars>({
          query: GET_POKEMON_BY_NAME,
          variables: { name: targetName },
          fetchPolicy: "cache-first",
        })
        .catch(() => {
          prefetchedNamesRef.current.delete(normalized);
        });
    },
    [client, isOffline],
  );

  if (loading && !pokemon) {
    return <PokemonDetailsSkeleton />;
  }

  if (error && !pokemon) {
    return (
      <PokemonStateCard
        title="Could not load Pokemon data"
        description={
          isOffline
            ? "You are offline and this pokemon is not in local cache yet."
            : "Network request failed while loading this pokemon."
        }
        detail={error.message}
      />
    );
  }

  if (!pokemon) {
    return (
      <PokemonStateCard
        title="Pokemon not found"
        description="Check spelling or try another name like Bulbasaur, Charmander, or Squirtle."
      />
    );
  }

  return (
    <>
      <PokemonSummarySection pokemon={pokemon} />
      <PokemonAttacksSection pokemon={pokemon} />
      <PokemonEvolutionsSection
        pokemon={pokemon}
        onPrefetch={prefetchPokemon}
        onSelectPokemon={onSelectPokemon}
      />
    </>
  );
}
