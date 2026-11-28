import { profile } from "@/lib/content";
import { Section } from "@/components/section";

const practice = [
  {
    name: "chrome-extension-mnow",
    description: "A Chrome extension for a quick grab of anything.",
    href: "https://github.com/kavishsoam/chrome-extension-mnow",
  },
  {
    name: "ionic-publish",
    description: "First time publish.",
    href: "https://github.com/kavishsoam/ionic-publish",
  },
  {
    name: "dev_kavish",
    description: "An Ionic application for learning.",
    href: "https://github.com/kavishsoam/dev_kavish",
  },
  {
    name: "Algorithm-abdul-bari-Study-Notes",
    description: "Study notes.",
    href: "https://github.com/kavishsoam/Algorithm-abdul-bari-Study-Notes",
  },
];

export function GithubActivity() {
  return (
    <Section
      id="github"
      index="06"
      eyebrow="GitHub"
      title="Earlier practice lives on GitHub."
      intro="The public profile says those repositories are earlier practice projects and study notes, and that current production work is described on LinkedIn."
      className="bg-cream"
    >
      <a
        href={profile.github}
        className="serif text-3xl font-light underline-offset-4 hover:underline"
        target="_blank"
        rel="noreferrer"
      >
        github.com/kavishsoam
      </a>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {practice.map((repo) => (
          <li key={repo.name}>
            <a
              href={repo.href}
              target="_blank"
              rel="noreferrer"
              className="block h-full rounded-3xl border border-line bg-paper p-5 transition-colors hover:border-forest"
            >
              <p className="text-sm">{repo.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{repo.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
