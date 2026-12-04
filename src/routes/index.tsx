import SkillCard from "#/components/SkillCard";
import { createFileRoute, notFound, useRouter } from "@tanstack/react-router";

const POKEMON_API_URL = "https://pokeapi.co/api/v2/pokemon?limit=10";

export const Route = createFileRoute("/")({
  component: App,
  pendingComponent: () => <div className="p-14 text-center">Loading...</div>,
  pendingMs: 800,
  onLeave: () => {
    console.log("Leaving the route");
  },
  errorComponent: ({ error }: any) => {
    const router = useRouter();
    return (
      <div className="p-14 text-center">
        <p className="mb-4 text-lg font-bold text-red-500">
          Oops! Error happened!
        </p>
        <button onClick={() => router.invalidate()} className="demo-button">
          Try Again
        </button>
        <pre className="text-left">{error.message}</pre>
      </div>
    );
  },
  notFoundComponent: () => {
    return <div className="p-14 text-center">404 Not Found</div>;
  },
  loader: async () => {
    const res = await fetch(POKEMON_API_URL);
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    const data = await res.json();
    if (!data || !data.results || data.results.length === 0) {
      throw notFound();
    }
    return data;
  },
});

function App() {
  const data = Route.useLoaderData();
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
        <p className="island-kicker mb-3">TanStack Start Base Template</p>
        <ul className="mt-6 list-none p-0 space-y-5">
          {data?.results?.map((pokemon: { name: string }) => (
            <li key={pokemon.name}>
              <SkillCard name={pokemon.name} />
            </li>
          ))}
        </ul>

        {/* <ul className="mt-6 list-none p-0 space-y-5">
          <li>
            <SkillCard name="Tanstack Start" />
          </li>
          <li>
            <SkillCard name="React Router" />
          </li>
          <li>
            <SkillCard name="React Query" />
          </li>
          <li>
            <SkillCard name="React Table" />
          </li>
        </ul> */}
      </section>
    </main>
  );
}
