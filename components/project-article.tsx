import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Project } from "@/lib/content";
import { Flow } from "@/components/flow";

function Block({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h2 className="text-xs tracking-[0.2em] text-copper uppercase">{title}</h2>
      <ul className="mt-4 space-y-3 text-base leading-relaxed">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectArticle({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
        <ArrowLeft size={16} />
        All projects
      </Link>
      <p className="mt-10 text-xs tracking-[0.2em] text-copper uppercase">{project.timeframe}</p>
      <h1 className="serif mt-4 text-5xl leading-tight font-light tracking-tight sm:text-6xl">
        {project.name}
      </h1>
      <p className="mt-4 text-sm text-muted">{project.context}</p>
      <p className="mt-8 text-lg leading-relaxed">{project.summary}</p>
      {project.stack.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {project.flow ? (
        <div className="mt-12">
          <h2 className="text-xs tracking-[0.2em] text-copper uppercase">Flow on record</h2>
          <div className="mt-4">
            <Flow steps={project.flow} />
          </div>
        </div>
      ) : null}
      <div className="mt-12 grid gap-10">
        <Block title="Role" items={project.role} />
        <Block title="What the record describes" items={project.contributions} />
        <Block title="Outcomes on record" items={project.outcomes} />
      </div>
      {project.limits ? (
        <p className="mt-12 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          {project.limits}
        </p>
      ) : null}
    </article>
  );
}
