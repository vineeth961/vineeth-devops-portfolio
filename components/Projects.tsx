import Section from "./Section";
import { projects, githubProjects } from "@/data/content";

export default function Projects() {
  return (
    <Section id="projects" label="featured work" title="Projects & case studies">
      <div className="space-y-6">
        {projects.map((p) => (
          <article
            key={p.name}
            className={`rounded-xl border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 dark:bg-white/[0.03] sm:p-8 ${
              p.featured
                ? "border-emerald-500/40"
                : "border-slate-200 dark:border-white/10"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{p.name}</h3>
              <span className="font-mono text-xs text-slate-500">{p.context}</span>
            </div>

            <dl className="mt-5 grid gap-5 sm:grid-cols-[110px_1fr]">
              <dt className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Problem
              </dt>
              <dd>{p.problem}</dd>

              <dt className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                What I built
              </dt>
              <dd>
                <ul className="list-disc space-y-1.5 pl-5 marker:text-slate-400">
                  {p.solution.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>

              <dt className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Outcome
              </dt>
              <dd>{p.outcome}</dd>
            </dl>

            {(p.repo || p.demo) && (
              <div className="mt-6 flex gap-4 text-sm">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline dark:text-emerald-400">
                    GitHub →
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline dark:text-emerald-400">
                    Live demo →
                  </a>
                )}
              </div>
            )}

            {p.tools && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <li
                    key={t}
                    className="rounded border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-400"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

      {githubProjects.length > 0 && (
        <div className="mt-12">
          <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            More on GitHub
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {githubProjects.map((r) => (
              <li key={r.repo}>
                <a
                  href={r.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full rounded-lg border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">{r.name}</span>
                  <span className="mt-2 block text-sm">{r.description}</span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {r.tools.map((t) => (
                      <span key={t} className="rounded border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:text-slate-400">
                        {t}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
