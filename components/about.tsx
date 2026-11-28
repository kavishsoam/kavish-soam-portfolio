import { about, profile } from "@/lib/content";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="A full-stack path, from the interface through the release."
      intro={about.lead}
    >
      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-ink/90 sm:text-lg">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-sm tracking-wide text-muted">
              {profile.pronouns} · {profile.languages.join(" and ")}
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4">
          {about.focus.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="rounded-3xl border border-line bg-cream p-6">
                <h3 className="serif text-2xl font-light">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
