"use client";

import { Evolution } from "@/src/types/pokemon";
import { ProgressivePokemonImage } from "@/src/ui/progressive-pokemon-image";
import { TypeBadge } from "@/src/ui/type-badge";

type Props = Evolution;
type EvolutionCardProps = Props & {
  onPrefetch?: (name: string) => void;
  onSelectPokemon: (name: string) => void;
};

export function PokemonEvolutionCard({
  id,
  number,
  name,
  image,
  types,
  onPrefetch,
  onSelectPokemon,
}: EvolutionCardProps) {
  const onClick = () => {
    onSelectPokemon(name || "");
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => onPrefetch?.(name || "")}
      onFocus={() => onPrefetch?.(name || "")}
      onTouchStart={() => onPrefetch?.(name || "")}
      className="w-[140px] rounded border border-zinc-200 p-2 text-left dark:border-zinc-800"
    >
      <div className="relative mb-1 aspect-square w-full overflow-hidden rounded border border-zinc-200 dark:border-zinc-800">
        {image ? (
          <ProgressivePokemonImage
            src={image}
            alt={name || "Pokemon Image"}
            sizes="140px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
            No image
          </div>
        )}
      </div>
      <p className="text-sm font-medium">
        #{number} {name}
      </p>
      <div className="mt-1 flex flex-wrap gap-1">
        {(types ?? []).map((type) => (
          <TypeBadge key={`${id}-${type}`} type={type} />
        ))}
      </div>
    </button>
  );
}

