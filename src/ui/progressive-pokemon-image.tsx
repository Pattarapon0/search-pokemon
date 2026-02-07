"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  alt: string;
  src: string;
  sizes: string;
  loading?: "lazy" | "eager";
};

export function ProgressivePokemonImage({
  alt,
  src,
  sizes,
  loading = "lazy",
}: Props) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const loaded = loadedSrc === src;

  return (
    <>
      {!loaded ? (
        <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-800" />
      ) : null}
      <Image
        key={src}
        src={src}
        alt={alt || "Pokemon Image"}
        fill
        sizes={sizes}
        loading={loading}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setLoadedSrc(src)}
        className={`object-contain transition-opacity duration-300 bg-white ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
