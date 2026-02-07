import { PokemonDetailsSkeleton } from "@/src/ui/pokemon-details-skeleton";

export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-6">
      <PokemonDetailsSkeleton />
    </main>
  );
}
