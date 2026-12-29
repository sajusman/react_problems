import { useState } from "react";
import {
  HIERARCHY_LABELS,
  REGISTRY,
  type SectionHierarchy,
} from "./registry";

const HIERARCHIES: SectionHierarchy[] = [
  "react-internals",
  "interview-problems",
];

function App() {
  const [selectedId, setSelectedId] = useState<string>(REGISTRY[0].id);
  const active =
    REGISTRY.find((item) => item.id === selectedId) ?? REGISTRY[0];
  const ActiveComponent = active.component;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 lg:sticky lg:top-8 lg:w-64">
          <div className="mb-5 border-b border-zinc-800 pb-3">
            <h1 className="text-sm font-semibold tracking-tight text-zinc-100">
              React Problems
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400">
              Internals & interview exercises
            </p>
          </div>

          <nav aria-label="Problems" className="flex flex-col gap-5">
            {HIERARCHIES.map((hierarchy) => {
              const items = REGISTRY.filter(
                (entry) => entry.hierarchy === hierarchy,
              );
              const meta = HIERARCHY_LABELS[hierarchy];

              return (
                <div key={hierarchy} className="space-y-1.5">
                  <div className="px-2">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      {meta.title}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    {items.map((item) => {
                      const isActive = item.id === active.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                            isActive
                              ? "bg-zinc-800 text-zinc-100 ring-1 ring-zinc-700"
                              : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                          }`}
                        >
                          {item.title}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">
          <header className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {HIERARCHY_LABELS[active.hierarchy].title}
              </span>
              <code className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                {active.sourcePath}
              </code>
            </div>

            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              {active.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
              {active.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {active.blogUrl && (
                <a
                  href={active.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-emerald-400 transition hover:underline"
                >
                  Read write-up →
                </a>
              )}
            </div>
          </header>

          <section className="flex min-h-[380px] items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 p-6">
            <ActiveComponent />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
