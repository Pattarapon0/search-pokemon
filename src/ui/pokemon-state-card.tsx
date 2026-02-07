import type { ReactNode } from "react";
import { CARD_CLASS } from "@/src/ui/styles";

type Props = {
  title: string;
  description: string;
  detail?: string;
  action?: ReactNode;
};

export function PokemonStateCard({ title, description, detail, action }: Props) {
  return (
    <section className={CARD_CLASS}>
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
        {description}
      </p>
      {detail ? (
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{detail}</p>
      ) : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </section>
  );
}

