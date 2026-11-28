import type { ReactNode } from "react";

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className = "",
  tone = "light",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const quiet = tone === "dark" ? "text-cream/65" : "text-muted";
  return (
    <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 grid gap-6 md:grid-cols-[8rem_1fr] md:items-end">
          <p className="text-sm tracking-[0.22em] text-copper uppercase">{index}</p>
          <div>
            <p className={`text-xs tracking-[0.22em] uppercase ${quiet}`}>{eyebrow}</p>
            <h2 className="serif mt-3 max-w-3xl text-4xl leading-tight font-light tracking-tight sm:text-5xl">
              {title}
            </h2>
            {intro ? (
              <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${quiet}`}>{intro}</p>
            ) : null}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
