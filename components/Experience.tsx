import Section from "./Section";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience" label="experience" title="Where I've worked">
      <ol className="relative space-y-10 border-l border-slate-200 pl-6 dark:border-white/10">
        {experience.map((job) => (
          <li key={job.company + job.period} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-slate-50 dark:ring-[#0b1020]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {job.role} <span className="font-normal text-slate-500">· {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-slate-500">{job.period}</span>
            </div>
            {job.location && <p className="mt-0.5 text-sm text-slate-500">{job.location}</p>}
            <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-slate-400">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
