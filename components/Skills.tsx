import Section from "./Section";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <Section id="skills" label="skills" title="Toolbox">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((g) => (
          <div
            key={g.group}
            className="rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              {g.group}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li
                  key={i}
                  className="rounded bg-slate-100 px-2 py-0.5 text-sm text-slate-700 dark:bg-white/5 dark:text-slate-300"
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
