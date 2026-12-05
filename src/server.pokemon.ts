import { createServerFn } from "@tanstack/react-start";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon?limit=10";

export const getPokemonFn = createServerFn({ method: "GET" }).handler(
  async () => {
    console.log("Fetching data from the server...");
    const res = await fetch(POKEMON_API_URL);
    const data = await res.json();
    return data;
  },
);

export const saveFavoritePokemonFn = createServerFn({ method: "POST" })
  .validator((name: string) => name)
  .handler(async (data) => {
    console.log("Saving favorite Pokemon to the server...");
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return {
      success: true,
      saved: data,
      message: `Saved as a favorite Pokemon.`,
    };
  });
