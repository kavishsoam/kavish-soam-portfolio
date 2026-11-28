import { roles, type Role } from "@/lib/content";
import { Section } from "@/components/section";

function groupRoles(items: Role[]) {
  const groups: { company: string; roles: Role[] }[] = [];
  for (const role of items) {
    const current = groups[groups.length - 1];
    if (current && current.company === role.company) {
      current.roles.push(role);
    } else {
      groups.push({ company: role.company, roles: [role] });
    }
  }
  return groups;
}

export function Experience() {
  const groups = groupRoles(roles);

  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="From internship screens to technical lead."
      intro="Titles and dates follow the LinkedIn experience record. Gemini client products stay unnamed where the profile keeps them unnamed."
    >
      <div className="relative space-y-14">
        {groups.map((group) => (
          <div key={group.company}>
            <h3 className="serif text-3xl font-light">{group.company}</h3>
            <ol className="mt-6 border-l border-line">
              {group.roles.map((role) => (
                <li key={`${role.title}-${role.dates}`} className="relative pb-10 pl-8 last:pb-0">
                  <span className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-forest" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <p className="text-lg">{role.title}</p>
                    <p className="text-sm text-muted">{role.dates}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {role.employment} · {role.place}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/90 sm:text-base">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="pl-4 before:mr-2 before:text-copper before:content-['–']">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {role.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-cream px-3 py-1 text-xs tracking-wide text-forest"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
