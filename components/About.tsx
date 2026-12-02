import Section from "./Section";
import { profile } from "@/data/content";

export default function About() {
  return (
    <Section id="about" label="about" title="About">
      <div className="max-w-2xl space-y-4 text-base leading-relaxed">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}
