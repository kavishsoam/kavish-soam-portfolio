import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/content";
import { withBase } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
        <div>
          <p className="text-xs tracking-[0.28em] text-cream/70 uppercase">
            {profile.role} · {profile.location}
          </p>
          <h1 className="serif mt-6 text-6xl leading-[0.92] font-light tracking-tight sm:text-7xl lg:text-8xl">
            Kavish
            <span className="block">Soam</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/80 sm:text-xl">
            Full-stack delivery for client products: Node.js and TypeScript services, Angular,
            React, and Next.js interfaces, and AWS Lambda through release.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/55">{profile.headline}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm text-forest"
            >
              View projects
              <ArrowUpRight size={16} />
            </Link>
            <a
              href={withBase(profile.resumePath)}
              download
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-3 text-sm text-cream"
            >
              Download resume
              <Download size={16} />
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-cream/80 underline-offset-4 hover:underline"
            >
              Contact me
            </Link>
          </div>
        </div>
        <aside className="border-t border-cream/20 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <p className="text-xs tracking-[0.22em] text-cream/55 uppercase">Now</p>
          <p className="serif mt-4 text-3xl leading-tight font-light">
            Gemini Solutions
          </p>
          <p className="mt-3 text-sm leading-relaxed text-cream/75">
            Technical Solutions Lead since April 2025. Full-stack delivery on Node.js,
            TypeScript, Angular, React, Next.js, and AWS Lambda.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 text-sm">
            <div>
              <dt className="text-cream/50">Practice</dt>
              <dd className="mt-1">Since 2019</dd>
            </div>
            <div>
              <dt className="text-cream/50">Based in</dt>
              <dd className="mt-1">Gurugram</dd>
            </div>
            <div>
              <dt className="text-cream/50">Focus</dt>
              <dd className="mt-1">Backend, cloud, delivery</dd>
            </div>
            <div>
              <dt className="text-cream/50">Also</dt>
              <dd className="mt-1">Hybrid apps with Ionic</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
