import { createServerFn } from "@tanstack/react-start";

const POKE_API_URL = "https://pokeapi.co/api/v2/pokemon?limit=10";

export const getPokemenonfn = createServerFn({ method: "GET" }).handler(async () => {
  const response = await fetch(POKE_API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch data from PokeAPI");
  }

  const data = await response.json();
  console.log("Server side loader data:", data);

  // This returns an object that looks like: { results: [ { name: "bulbasaur", ... }, ... ] }
  return data;
})

export const saveFavoritePokemonFn = createServerFn({ method: "POST" })
.inputValidator((name : string) => name ).handler(async ({ data }) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("executing saveFavoritePokemonFn on the server");

  return {success : true , saved : data }
})