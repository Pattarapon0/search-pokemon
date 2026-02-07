import { normalizePokemonData } from "@/src/lib/normalize-pokemon-data";
import {
  bulbasaurMock,
  charmanderMock,
  squirtleMock,
} from "@/src/test/mocks/pokemon";

describe("normalizePokemonData", () => {
  it("maps Bulbasaur with Grass type", () => {
    const result = normalizePokemonData(bulbasaurMock);

    expect(result).not.toBeNull();
    expect(result?.name).toBe("Bulbasaur");
    expect(result?.types).toContain("Grass");
  });

  it("maps Charmander with Fire type", () => {
    const result = normalizePokemonData(charmanderMock);

    expect(result).not.toBeNull();
    expect(result?.name).toBe("Charmander");
    expect(result?.types).toContain("Fire");
  });

  it("maps Squirtle with Water type", () => {
    const result = normalizePokemonData(squirtleMock);

    expect(result).not.toBeNull();
    expect(result?.name).toBe("Squirtle");
    expect(result?.types).toContain("Water");
  });
});
