import Section from "./Section";
import { profile } from "@/data/content";

export default function Contact() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { label: "LinkedIn", value: "vineeth-mn", href: profile.linkedin },
    ...(profile.github ? [{ label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github }] : []),
  ];

  return (
    <Section id="contact" label="contact" title="Let's talk">
      <p className="max-w-xl">
        I'm open to DevOps, cloud and Linux infrastructure roles. The quickest way to reach me is email.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.label}>
            <a
              href={i.href}
              target={i.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="block rounded-lg border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="block font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {i.label}
              </span>
              <span className="mt-1 block break-all text-slate-900 dark:text-white">{i.value}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-slate-500">{profile.location}</p>
    </Section>
  );
}
