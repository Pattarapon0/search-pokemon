import { PokemonEvolutionCard } from "@/src/components/pokemon/pokemon-evolution-card";
import { CARD_CLASS } from "@/src/ui/styles";
import type { NormalizedPokemon } from "@/src/lib/normalize-pokemon-data";

export function PokemonEvolutionsSection({
  pokemon,
  onPrefetch,
  onSelectPokemon,
}: {
  pokemon: NormalizedPokemon;
  onPrefetch: (name: string) => void;
  onSelectPokemon: (name: string) => void;
}) {
  return (
    <section className={`section-enter ${CARD_CLASS}`}>
      <h3 className="mb-3 text-base font-semibold">Evolutions</h3>
      {pokemon.evolutions.length === 0 && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No evolutions listed.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {pokemon.evolutions.map((evolution) => (
          <PokemonEvolutionCard
            key={evolution.id}
            id={evolution.id}
            number={evolution.number}
            name={evolution.name}
            image={evolution.image}
            types={evolution.types}
            onPrefetch={onPrefetch}
            onSelectPokemon={onSelectPokemon}
          />
        ))}
      </div>
    </section>
  );
}

