import { certifications, education } from "@/lib/content";
import { Section } from "@/components/section";

export function Credentials() {
  return (
    <Section
      id="credentials"
      index="05"
      eyebrow="Credentials"
      title="Education, courses, and verified badges."
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h3 className="text-xs tracking-[0.2em] text-copper uppercase">Education</h3>
          <ol className="mt-6 space-y-6">
            {education.map((item) => (
              <li key={item.credential} className="border-t border-line pt-5">
                <p className="text-lg">{item.credential}</p>
                <p className="mt-1 text-sm text-muted">{item.school}</p>
                <p className="text-sm text-muted">{item.detail}</p>
                <p className="mt-2 text-sm">
                  {[item.dates, item.note].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-xs tracking-[0.2em] text-copper uppercase">Certifications</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {certifications.map((item) => (
              <li key={`${item.issuer}-${item.name}`} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="max-w-xl text-base">{item.name}</p>
                  <p className="text-sm text-muted">{item.date}</p>
                </div>
                <p className="mt-1 text-sm text-copper">{item.issuer}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.note}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 inline-block text-sm underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View credential
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
