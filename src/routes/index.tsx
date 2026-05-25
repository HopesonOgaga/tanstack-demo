import SkillCard from "#/components/skillcard";
import { createFileRoute } from "@tanstack/react-router";

const POKE_API_URL = "https://pokeapi.co/api/v2/pokemon?limit=10";
export const Route = createFileRoute("/")({
  component: App,
  pendingComponent: () => (
    <div className="p-4 bg-yellow-100 text-yellow-800">Loading...</div>
  ),

  pendingMs: 500,

  loader: async () => {
    const response = await fetch(POKE_API_URL);
    if (!response.ok) throw new Error("Failed to fetch data from PokeAPI");

    const data = await response.json();

    console.log("loader data:", data);

    return data;
  },
  errorComponent: () => {
    return (
      <div className="p-4 bg-red-100 text-red-800">Error loading data.</div>
    );
  },
});

function App() {
  const data = Route.useLoaderData();
  return (
    <main className="">
      {" "}
      <p>hello world </p>
      <ul className="mt-6 list-none prose-yellow space-y-5">
        {data.results.map((pokemon: { name: string }) => (
          <li key={pokemon.name}>
            <SkillCard name={pokemon.name} />
          </li>
        ))}
      </ul>
      <ul className="flex flex-col gap-4">
        {/* <li><SkillCard name="Example Skill" /></li>
      <li><SkillCard name="tanstack Skill" /></li>
      <li><SkillCard name="api Skill" /></li> */}
      </ul>
    </main>
  );
}
