import { skillGroups } from "@/lib/content";
import { Section } from "@/components/section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical skills"
      title="The tools named on the profile and the resume."
      intro="Grouped from LinkedIn skills, role descriptions, and the March 2026 resume. Tutorial certificates are listed with credentials, not treated as current production languages."
      className="bg-cream"
    >
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.title} className="bg-cream p-6 sm:p-7">
            <h3 className="text-xs tracking-[0.2em] text-copper uppercase">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
