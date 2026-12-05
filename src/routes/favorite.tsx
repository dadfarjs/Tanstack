import { saveFavoritePokemonFn } from "#/server.pokemon";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";

export const Route = createFileRoute("/favorite")({
  component: RouteComponent,
});

function RouteComponent() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const savePokemon = useServerFn(saveFavoritePokemonFn);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Saving...");
    savePokemon({ data: name });
    setStatus("Saved successfully!");
    setName("");
  };

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <h1>Save a Pokemon</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
          placeholder="Enter Pokemon name"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Save
        </button>
      </form>
      <p className="mt-4">{status}</p>
    </main>
  );
}
