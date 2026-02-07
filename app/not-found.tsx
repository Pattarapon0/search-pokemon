import { PokemonStateCard } from "@/src/ui/pokemon-state-card";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-6">
      <PokemonStateCard
        title="Page not found"
        description="This page does not exist. Use the home search to find a pokemon."
      />
    </main>
  );
}
