"use client";

import { useEffect, useState } from "react";

type Props = {
  initialName?: string;
  onSearch: (name: string) => void;
};

export function PokemonSearchForm({ initialName = "", onSearch }: Props) {
  const [value, setValue] = useState(initialName);

  useEffect(() => {
    setValue(initialName);
  }, [initialName]);

  const submit = (formData: FormData) => {
    const name = String(formData.get("name") ?? "").trim();
    if (!name) return;
    onSearch(name);
  };

  return (
    <form action={submit} className="flex flex-col gap-2 sm:flex-row">
      <input
        name="name"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Try Bulbasaur"
        className="w-full rounded border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
      />
      <button
        type="submit"
        className="rounded bg-zinc-900 px-4 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
        Search
      </button>
    </form>
  );
}

