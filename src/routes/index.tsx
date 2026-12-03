import SkillCard from "#/components/SkillCard";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
        <p className="island-kicker mb-3">TanStack Start Base Template</p>

        <ul className="mt-6 list-none p-0 space-y-5">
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
        </ul>
      </section>
    </main>
  );
}
