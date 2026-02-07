"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { PokemonSearchForm } from "@/src/components/pokemon/pokemon-search-form";
import { PokemonSearchResults } from "@/src/components/pokemon/pokemon-search-results";
import { CARD_CLASS } from "@/src/ui/styles";

export function PokemonSearchShell() {
  const [name, setName] = useState(() => {
    if (typeof window === "undefined") return "";
    const params = new URLSearchParams(window.location.search);
    return (params.get("name") ?? "").trim();
  });

  const updateUrl = useCallback((nextName: string) => {
    const params = new URLSearchParams(window.location.search);

    if (nextName) {
      params.set("name", nextName);
    } else {
      params.delete("name");
    }

    const query = params.toString();
    const url = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;

    window.history.pushState(null, "", url);
  }, []);

  const handleSelectPokemon = useCallback(
    (nextName: string) => {
      const normalized = nextName.trim();
      if (!normalized) return;
      setName(normalized);
      updateUrl(normalized);
    },
    [updateUrl],
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextParams = new URLSearchParams(window.location.search);
      setName((nextParams.get("name") ?? "").trim());
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-6">
      <header className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Image src="/pokeball.png" alt="Pokeball" width={28} height={28} />
          <span>Search Pokemon</span>
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {name ? `Showing: ${name}` : "Search by name using GraphQL."}
        </p>
      </header>

      <section className={CARD_CLASS}>
        <PokemonSearchForm initialName={name} onSearch={handleSelectPokemon} />
      </section>

      <PokemonSearchResults name={name} onSelectPokemon={handleSelectPokemon} />
    </main>
  );
}
