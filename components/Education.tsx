import Section from "./Section";
import { education } from "@/data/content";

export default function Education() {
  return (
    <Section id="education" label="education" title="Training & education">
      <ul className="space-y-4">
        {education.training.map((t) => (
          <li key={t.title}>
            <p className="font-medium text-slate-900 dark:text-white">{t.title}</p>
            <p className="text-sm text-slate-500">{t.org}</p>
          </li>
        ))}
        <li>
          <p className="font-medium text-slate-900 dark:text-white">{education.degree.title}</p>
          <p className="text-sm text-slate-500">{education.degree.org}</p>
        </li>
      </ul>
    </Section>
  );
}
