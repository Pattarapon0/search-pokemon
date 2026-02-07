export type Attack = {
  name?: string | null;
  type?: string | null;
  damage?: number | null;
};

export type Evolution = {
  id?: string | null;
  number?: string | null;
  name?: string | null;
  image?: string | null;
  types?: string[] | null;
};

export type PokemonSize = {
  minimum?: string | null;
  maximum?: string | null;
};

export type Pokemon = {
  id?: string | null;
  number?: string | null;
  name?: string | null;
  image?: string | null;
  types?: string[] | null;
  classification?: string | null;
  weight?: PokemonSize | null;
  height?: PokemonSize | null;
  resistant?: string[] | null;
  weaknesses?: string[] | null;
  fleeRate?: number | null;
  maxCP?: number | null;
  maxHP?: number | null;
  attacks?: {
    fast?: Attack[] | null;
    special?: Attack[] | null;
  } | null;
  evolutions?: Evolution[] | null;
};

