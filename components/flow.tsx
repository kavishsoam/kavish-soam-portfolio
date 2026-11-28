import type { FlowStep } from "@/lib/content";

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-3xl border border-line bg-cream p-5">
          <p className="text-xs tracking-[0.18em] text-copper uppercase">0{index + 1}</p>
          <p className="serif mt-3 text-2xl font-light">{step.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}
