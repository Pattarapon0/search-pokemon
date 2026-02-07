"use client";

import { PokemonStateCard } from "@/src/ui/pokemon-state-card";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-6">
      <PokemonStateCard
        title="Something went wrong"
        description="An unexpected error occurred while rendering this page."
        detail={error.message}
        action={
          <button
            type="button"
            onClick={reset}
            className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Retry
          </button>
        }
      />
    </main>
  );
}
