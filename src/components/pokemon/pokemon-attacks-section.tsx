import { CARD_CLASS } from "@/src/ui/styles";
import { TypeBadge } from "@/src/ui/type-badge";
import type { NormalizedPokemon } from "@/src/lib/normalize-pokemon-data";

export function PokemonAttacksSection({ pokemon }: { pokemon: NormalizedPokemon }) {
  return (
    <section className={`section-enter grid gap-4 sm:grid-cols-2 ${CARD_CLASS}`}>
      <div>
        <h3 className="mb-2 text-base font-semibold">Fast Attacks</h3>
        <ul className="space-y-1 text-sm">
          {pokemon.attacks.fast.length === 0 && (
            <li className="text-zinc-600 dark:text-zinc-400">
              No fast attacks listed.
            </li>
          )}
          {pokemon.attacks.fast.map((attack) => (
            <li key={`fast-${attack.name}`} className="flex items-center gap-2">
              <span>{attack.name}</span>
              <TypeBadge type={attack.type} />
              <span className="text-zinc-600 dark:text-zinc-400">
                {attack.damage}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mb-2 text-base font-semibold">Special Attacks</h3>
        <ul className="space-y-1 text-sm">
          {pokemon.attacks.special.length === 0 && (
            <li className="text-zinc-600 dark:text-zinc-400">
              No special attacks listed.
            </li>
          )}
          {pokemon.attacks.special.map((attack) => (
            <li key={`special-${attack.name}`} className="flex items-center gap-2">
              <span>{attack.name}</span>
              <TypeBadge type={attack.type} />
              <span className="text-zinc-600 dark:text-zinc-400">
                {attack.damage}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

