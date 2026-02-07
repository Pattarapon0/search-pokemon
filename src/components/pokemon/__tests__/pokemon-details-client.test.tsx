import { type MockedResponse } from "@apollo/client/testing";
import { MockedProvider } from "@apollo/client/testing/react";
import { render, screen } from "@testing-library/react";
import { PokemonDetailsClient } from "@/src/components/pokemon/pokemon-details-client";
import { GET_POKEMON_BY_NAME } from "@/src/lib/graphql-queries";
import type { Pokemon } from "@/src/types/pokemon";
import {
  bulbasaurMock,
  charmanderMock,
  squirtleMock,
} from "@/src/test/mocks/pokemon";

type QueryData = {
  pokemon: Pokemon | null;
};

function createPokemonMock(name: string, pokemon: Pokemon): MockedResponse {
  return {
    request: {
      query: GET_POKEMON_BY_NAME,
      variables: { name },
    },
    result: {
      data: {
        pokemon,
      } as QueryData,
    },
  };
}

function renderPokemon(name: string, pokemon: Pokemon) {
  render(
    <MockedProvider mocks={[createPokemonMock(name, pokemon)]} addTypename={false}>
      <PokemonDetailsClient name={name} onSelectPokemon={() => {}} />
    </MockedProvider>,
  );
}

describe("PokemonDetailsClient", () => {
  it("shows Grass type for Bulbasaur", async () => {
    renderPokemon("Bulbasaur", bulbasaurMock);

    expect(
      await screen.findByRole("heading", { name: /bulbasaur/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Grass").length).toBeGreaterThan(0);
  });

  it("shows Fire type for Charmander", async () => {
    renderPokemon("Charmander", charmanderMock);

    expect(
      await screen.findByRole("heading", { name: /charmander/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Fire").length).toBeGreaterThan(0);
  });

  it("shows Water type for Squirtle", async () => {
    renderPokemon("Squirtle", squirtleMock);

    expect(
      await screen.findByRole("heading", { name: /squirtle/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Water").length).toBeGreaterThan(0);
  });
});
