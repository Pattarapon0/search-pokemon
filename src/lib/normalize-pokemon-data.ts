import type { Pokemon } from "@/src/types/pokemon";

export type NormalizedEvolution = {
  id: string;
  number: string;
  name: string;
  image: string | null;
  types: string[];
};

export type NormalizedPokemon = {
  id: string;
  number: string;
  name: string;
  image: string | null;
  classification: string;
  weight: {
    minimum: string;
    maximum: string;
  };
  height: {
    minimum: string;
    maximum: string;
  };
  resistant: string[];
  weaknesses: string[];
  fleeRate: number | null;
  maxCP: number | null;
  maxHP: number | null;
  types: string[];
  attacks: {
    fast: Array<{ name: string; type: string; damage: number }>;
    special: Array<{ name: string; type: string; damage: number }>;
  };
  evolutions: NormalizedEvolution[];
};

export function normalizePokemonData(
  pokemon: Pokemon | null,
): NormalizedPokemon | null {
  if (!pokemon) return null;

  const normalizeAttack = (
    attack: { name?: string | null; type?: string | null; damage?: number | null },
    index: number,
  ) => ({
    name: attack.name ?? `Unknown Attack ${index + 1}`,
    type: attack.type ?? "Unknown",
    damage: attack.damage ?? 0,
  });

  return {
    id: pokemon.id ?? "unknown-id",
    number: pokemon.number ?? "N/A",
    name: pokemon.name ?? "Unknown",
    image: pokemon.image ?? null,
    classification: pokemon.classification ?? "No classification",
    weight: {
      minimum: pokemon.weight?.minimum ?? "N/A",
      maximum: pokemon.weight?.maximum ?? "N/A",
    },
    height: {
      minimum: pokemon.height?.minimum ?? "N/A",
      maximum: pokemon.height?.maximum ?? "N/A",
    },
    resistant: pokemon.resistant ?? [],
    weaknesses: pokemon.weaknesses ?? [],
    fleeRate: pokemon.fleeRate ?? null,
    maxCP: pokemon.maxCP ?? null,
    maxHP: pokemon.maxHP ?? null,
    types: pokemon.types ?? [],
    attacks: {
      fast: (pokemon.attacks?.fast ?? []).map(normalizeAttack),
      special: (pokemon.attacks?.special ?? []).map(normalizeAttack),
    },
    evolutions: (pokemon.evolutions ?? []).map((evolution, index) => ({
      id: evolution?.id ?? `unknown-evolution-${index}`,
      number: evolution?.number ?? "N/A",
      name: evolution?.name ?? "Unknown",
      image: evolution?.image ?? null,
      types: evolution?.types ?? [],
    })),
  };
}

