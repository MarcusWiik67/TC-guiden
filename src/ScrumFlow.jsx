import React, { useState } from "react";
import {
  Target,
  ClipboardList,
  CalendarDays,
  ListTodo,
  Hammer,
  PackageCheck,
  Eye,
  RefreshCw,
  ArrowDown,
  Lightbulb
} from "lucide-react";

const steps = [
  {
    title: "Produktmål",
    Icon: Target,
    description: "Beskriver ett framtida tillstånd som Scrumteamet arbetar mot."
  },
  {
    title: "Product Backlog",
    Icon: ClipboardList,
    description: "En framväxande, ordnad lista över vad som behövs för att utveckla produkten."
  },
  {
    title: "Sprint Planning",
    Icon: CalendarDays,
    description: "Scrumteamet planerar varför Sprinten är värdefull, vad som kan göras och hur arbetet ska genomföras."
  },
  {
    title: "Sprintmål + Sprint Backlog",
    Icon: ListTodo,
    description: "Sprintmålet ger gemensam riktning. Sprintbackloggen innehåller målet, valda poster och planen för arbetet."
  },
  {
    title: "Daily, utvecklingsarbete & refinement",
    Icon: Hammer,
    description: "Teamet granskar framsteg, anpassar planen, utvecklar produkten och förbereder kommande arbete."
  },
  {
    title: "Inkrement",
    Icon: PackageCheck,
    description: "Ett konkret steg mot Produktmålet som uppfyller Definition of Done."
  },
  {
    title: "Sprint Review",
    Icon: Eye,
    description: "Scrumteamet och intressenter granskar resultatet och diskuterar vad som behöver anpassas."
  },
  {
    title: "Nya insikter tillbaka till Product Backlog",
    Icon: RefreshCw,
    description: "Lärdomar från Sprint Review kan påverka innehållet och ordningen i Product Backlog."
  }
];

export default function ScrumFlow() {
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);

  const active = pinned !== null ? pinned : hovered;

  return (
    <section
      aria-label="Scrums helhetsbild"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinned(null);
          setHovered(null);
        }
      }}
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
        Helhetsbilden
      </p>

      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        Hur hänger allt ihop?
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Hovra eller klicka på ett steg för att läsa mer.
      </p>

      <div className="mx-auto mt-8 max-w-3xl">
        {steps.map((step, index) => {
          const Icon = step.Icon;
          const expanded = active === index;

          return (
            <React.Fragment key={step.title}>
              <div>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`scrum-flow-detail-${index}`}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  onClick={() => {
                    setPinned(pinned === index ? null : index);
                  }}
                  className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    expanded
                      ? "border-teal-300 bg-teal-50 shadow-sm"
                      : "border-slate-200 bg-slate-50/70 hover:border-teal-300 hover:bg-teal-50/60"
                  }`}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-teal-700">
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="min-w-0 flex-1 font-semibold text-slate-900">
                    {step.title}
                  </span>

                  <span className="shrink-0 text-xs font-medium text-slate-400">
                    {index + 1} / {steps.length}
                  </span>
                </button>

                <div
                  id={`scrum-flow-detail-${index}`}
                  hidden={!expanded}
                  className="mx-3 rounded-b-xl border-x border-b border-teal-100 bg-teal-50/50 px-5 py-4 text-sm leading-7 text-slate-700"
                >
                  {step.description}
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center py-2 text-teal-600">
                  <ArrowDown
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-violet-100 bg-violet-50/70 p-5">
        <div className="flex items-center gap-3">
          <Lightbulb
            className="h-5 w-5 text-violet-700"
            aria-hidden="true"
          />

          <h3 className="font-semibold text-slate-900">
            Parallellt: Sprint Retrospective
          </h3>
        </div>

        <p className="mt-3 text-sm leading-7 text-slate-700">
          Sprint Retrospective hjälper Scrumteamet att granska sitt
          arbetssätt och välja förbättringar inför nästa Sprint.
        </p>
      </div>
    </section>
  );
}