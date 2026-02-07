import type { Pokemon } from "@/src/types/pokemon";

export const bulbasaurMock: Pokemon = {
  id: "UG9rZW1vbjowMDE=",
  number: "001",
  name: "Bulbasaur",
  image: "https://img.pokemondb.net/artwork/bulbasaur.jpg",
  types: ["Grass", "Poison"],
  classification: "Seed Pokemon",
  weight: { minimum: "6.04kg", maximum: "7.76kg" },
  height: { minimum: "0.61m", maximum: "0.79m" },
  resistant: ["Water", "Electric"],
  weaknesses: ["Fire", "Ice"],
  fleeRate: 0.1,
  maxCP: 951,
  maxHP: 1071,
};

export const charmanderMock: Pokemon = {
  id: "UG9rZW1vbjowMDQ=",
  number: "004",
  name: "Charmander",
  image: "https://img.pokemondb.net/artwork/charmander.jpg",
  types: ["Fire"],
  classification: "Lizard Pokemon",
  weight: { minimum: "7.44kg", maximum: "9.56kg" },
  height: { minimum: "0.53m", maximum: "0.69m" },
  resistant: ["Fire", "Grass"],
  weaknesses: ["Water", "Ground"],
  fleeRate: 0.1,
  maxCP: 841,
  maxHP: 955,
};

export const squirtleMock: Pokemon = {
  id: "UG9rZW1vbjowMDc=",
  number: "007",
  name: "Squirtle",
  image: "https://img.pokemondb.net/artwork/squirtle.jpg",
  types: ["Water"],
  classification: "Tiny Turtle Pokemon",
  weight: { minimum: "7.88kg", maximum: "10.13kg" },
  height: { minimum: "0.44m", maximum: "0.57m" },
  resistant: ["Fire", "Water"],
  weaknesses: ["Electric", "Grass"],
  fleeRate: 0.1,
  maxCP: 891,
  maxHP: 1008,
};
