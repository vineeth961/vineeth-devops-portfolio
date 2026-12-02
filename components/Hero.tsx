import { profile, pipeline } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative pb-12 pt-16 sm:pt-24">
      {profile.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profile.photo}
          alt={profile.name}
          className="fade-up mb-6 h-28 w-28 rounded-full border-2 border-emerald-500/60 object-cover shadow-lg sm:absolute sm:right-8 sm:mb-0 sm:h-44 sm:w-44"
        />
      )}
      <p className="fade-up font-mono text-sm text-emerald-600 dark:text-emerald-400">
        hello, I'm
      </p>
      <h1
        className="fade-up mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl"
        style={{ animationDelay: "80ms" }}
      >
        {profile.name}
      </h1>
      <p
        className="fade-up mt-3 text-lg text-slate-600 dark:text-slate-400 sm:text-xl"
        style={{ animationDelay: "160ms" }}
      >
        {profile.title}
      </p>
      <p
        className="fade-up mt-6 max-w-2xl text-xl font-medium leading-snug text-slate-800 dark:text-slate-200 sm:text-2xl"
        style={{ animationDelay: "240ms" }}
      >
        {profile.statement}
      </p>

      <div className="fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
        <a
          href="#projects"
          className="rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
        >
          View my work
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500 hover:text-emerald-600 dark:border-white/20 dark:text-slate-200 dark:hover:text-emerald-400"
        >
          Get in touch
        </a>
      </div>

      <ul className="fade-up mt-8 flex flex-wrap gap-2" style={{ animationDelay: "400ms" }}>
        {profile.highlights.map((h) => (
          <li
            key={h}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          >
            {h}
          </li>
        ))}
      </ul>

      <div
        className="fade-up mt-12 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-black/30"
        style={{ animationDelay: "480ms" }}
      >
        <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-2 dark:border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/20" />
          <span className="ml-3 font-mono text-xs text-slate-500">odoo-deploy pipeline</span>
        </div>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 px-4 py-4 font-mono text-xs sm:text-sm">
          {pipeline.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-emerald-700 dark:text-emerald-300">
                {step}
              </span>
              {i < pipeline.length - 1 && <span className="text-slate-400">→</span>}
            </li>
          ))}
          <li className="cursor text-emerald-500">▌</li>
        </ol>
      </div>
    </section>
  );
}
