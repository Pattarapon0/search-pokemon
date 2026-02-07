"use client";

import { PokemonDetailsClient } from "@/src/components/pokemon/pokemon-details-client";
import { PokemonStateCard } from "@/src/ui/pokemon-state-card";

export function PokemonSearchResults({
  name,
  onSelectPokemon,
}: {
  name: string;
  onSelectPokemon: (name: string) => void;
}) {
  if (!name) {
    return (
      <PokemonStateCard
        title="Start a search"
        description="Enter a pokemon name to load its details."
      />
    );
  }

  return <PokemonDetailsClient name={name} onSelectPokemon={onSelectPokemon} />;
}
