import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { profile } from "@/lib/content";
import { withBase } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Download Kavish Soam’s resume, the March 2026 PDF shared for applications.",
  alternates: { canonical: "/resume" },
};

const pages = [1, 2, 3];

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.22em] text-copper uppercase">Resume</p>
          <h1 className="serif mt-3 text-5xl font-light tracking-tight">Kavish Soam</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            The PDF attached to applications in March 2026. The site timeline uses the more detailed
            LinkedIn role dates where they differ from this one-page summary.
          </p>
        </div>
        <a
          href={withBase(profile.resumePath)}
          download
          className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm text-cream"
        >
          <Download size={16} />
          Download PDF
        </a>
      </div>
      <div className="mt-10 space-y-6">
        {pages.map((page) => (
          <Image
            key={page}
            src={withBase(`/resume/page-${page}.png`)}
            alt={`Kavish Soam resume, page ${page}`}
            width={1190}
            height={1684}
            className="h-auto w-full rounded-2xl border border-line bg-white"
            priority={page === 1}
          />
        ))}
      </div>
    </main>
  );
}
