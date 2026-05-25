import SkillCard from "#/components/skillcard";
// 1. FIXED: Removed "type" so we can actually call the function
import { getPokemenonfn } from "#/server/pokemon"; 
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
  pendingMs: 500,
  pendingComponent: () => (
    <div className="p-4 bg-yellow-100 text-yellow-800">Loading...</div>
  ),

  // 2. FIXED: Properly closed the async arrow function and returned the data
  loader: async () => {
    const data = await getPokemenonfn();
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
    <main className="max-w-2xl mx-auto px-4 py-8">
      <p className="text-xl font-bold text-gray-900">Hello World</p>
      
      <ul className="mt-6 list-none space-y-5">
        {/* 3. TIP: If getPokemenonfn returns an array directly instead of an object, 
               you might just need data.map(...) instead of data.results.map(...) */}
        {data?.results?.map((pokemon: { name: string }) => (
          <li key={pokemon.name}>
            <SkillCard name={pokemon.name} />
          </li>
        ))}
      </ul>
    </main>
  );
}