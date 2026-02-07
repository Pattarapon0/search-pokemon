import { ProgressivePokemonImage } from "@/src/ui/progressive-pokemon-image";
import { CARD_CLASS } from "@/src/ui/styles";
import { TypeBadge } from "@/src/ui/type-badge";
import type { NormalizedPokemon } from "@/src/lib/normalize-pokemon-data";

export function PokemonSummarySection({
  pokemon,
}: {
  pokemon: NormalizedPokemon;
}) {
  return (
    <section
      className={`section-enter grid gap-4 sm:grid-cols-[180px_1fr] ${CARD_CLASS}`}
      style={{ viewTransitionName: "pokemon-card" }}
    >
      <div
        className="relative h-45 w-45 overflow-hidden rounded border border-zinc-200 dark:border-zinc-800"
        style={{ viewTransitionName: "pokemon-image" }}
      >
        {pokemon.image ? (
          <ProgressivePokemonImage
            src={pokemon.image}
            alt={pokemon.name}
            sizes="180px"
            loading="eager"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
            No image
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h2
          className="text-xl font-semibold"
          style={{ viewTransitionName: "pokemon-title" }}
        >
          #{pokemon.number} {pokemon.name}
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {pokemon.classification}
        </p>
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">Weight:</span>{" "}
            {pokemon.weight.minimum} - {pokemon.weight.maximum}
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">Height:</span>{" "}
            {pokemon.height.minimum} - {pokemon.height.maximum}
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">Max CP:</span>{" "}
            {pokemon.maxCP ?? "N/A"}
          </p>
          <p className="text-zinc-700 dark:text-zinc-300">
            <span className="font-medium">Max HP:</span>{" "}
            {pokemon.maxHP ?? "N/A"}
          </p>
          <p className="text-zinc-700 dark:text-zinc-300 sm:col-span-2">
            <span className="font-medium">Flee Rate:</span>{" "}
            {pokemon.fleeRate !== null ? pokemon.fleeRate : "N/A"}
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <div>
            <p className="mb-1 font-medium text-zinc-700 dark:text-zinc-300">
              Type
            </p>
            <div className="flex flex-wrap gap-2">
              {pokemon.types.length > 0 ? (
                pokemon.types.map((type) => (
                  <TypeBadge key={`type-${type}`} type={type} />
                ))
              ) : (
                <span className="text-zinc-600 dark:text-zinc-400">N/A</span>
              )}
            </div>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div>
            <p className="mb-1 font-medium text-zinc-700 dark:text-zinc-300">
              Resistant
            </p>
            <div className="flex flex-wrap gap-2">
              {pokemon.resistant.length > 0 ? (
                pokemon.resistant.map((type) => (
                  <TypeBadge key={`resistant-${type}`} type={type} />
                ))
              ) : (
                <span className="text-zinc-600 dark:text-zinc-400">N/A</span>
              )}
            </div>
          </div>
          <div>
            <p className="mb-1 font-medium text-zinc-700 dark:text-zinc-300">
              Weaknesses
            </p>
            <div className="flex flex-wrap gap-2">
              {pokemon.weaknesses.length > 0 ? (
                pokemon.weaknesses.map((type) => (
                  <TypeBadge key={`weakness-${type}`} type={type} />
                ))
              ) : (
                <span className="text-zinc-600 dark:text-zinc-400">N/A</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
