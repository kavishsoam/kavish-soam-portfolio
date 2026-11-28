import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { Section } from "@/components/section";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Selected work"
      title="Work with a documented record."
      intro="Each page stays with what those sources actually say. Client systems are generalized, and unpublished architecture is left out."
      className="bg-forest text-cream"
      tone="dark"
    >
      <div className="grid gap-5">
        {featured.map((project, index) => (
          <article
            key={project.slug}
            className="grid gap-8 rounded-[2rem] border border-cream/15 bg-canopy/40 p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-end"
          >
            <p className="serif text-5xl font-light text-cream/35">0{index + 1}</p>
            <div>
              <p className="text-xs tracking-[0.18em] text-cream/55 uppercase">{project.timeframe}</p>
              <h3 className="serif mt-3 text-3xl font-light sm:text-4xl">{project.name}</h3>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/75 sm:text-base">
                {project.summary}
              </p>
              {project.stack.length > 0 ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-full border border-cream/20 px-3 py-1 text-xs">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-sm text-cream underline-offset-4 hover:underline"
            >
              Project detail
              <ArrowUpRight size={16} />
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-14">
        <h3 className="text-xs tracking-[0.22em] text-cream/55 uppercase">Also on the resume</h3>
        <ul className="mt-6 divide-y divide-cream/15 border-y border-cream/15">
          {rest.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="grid gap-2 py-5 transition-colors hover:text-cream sm:grid-cols-[1fr_auto] sm:items-baseline"
              >
                <span>
                  <span className="serif text-2xl font-light">{project.name}</span>
                  <span className="mt-1 block text-sm text-cream/65">{project.summary}</span>
                </span>
                <span className="text-sm text-cream/55">{project.timeframe}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
