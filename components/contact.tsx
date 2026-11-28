import { Download, Mail } from "lucide-react";
import { profile } from "@/lib/content";
import { withBase } from "@/lib/site";
import { Section } from "@/components/section";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: "linkedin.com/in/soam", href: profile.linkedin },
  { label: "GitHub", value: "github.com/kavishsoam", href: profile.github },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Open to full-stack and technical lead conversations."
      intro="Gurugram, with hybrid and remote work already part of the recent roles."
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <a
          href={`mailto:${profile.email}`}
          className="serif block text-4xl leading-tight font-light tracking-tight break-all underline-offset-4 hover:underline sm:text-5xl"
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm text-cream"
          >
            <Mail size={16} />
            Contact me
          </a>
          <a
            href={withBase(profile.resumePath)}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm"
          >
            <Download size={16} />
            Download resume
          </a>
        </div>
      </div>
      <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((item) => (
          <div key={item.label}>
            <dt className="text-xs tracking-[0.18em] text-muted uppercase">{item.label}</dt>
            <dd className="mt-2">
              <a href={item.href} className="underline-offset-4 hover:underline" target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
                {item.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
