import Image from "next/image";
import Link from "next/link";
import { TeamGuideStoreLink } from "@/components/TeamGuideStoreLink";
import { TEAM_GUIDES, TEAM_GUIDE_LANGUAGES, TeamGuideLanguage } from "@/lib/team-guide";

export function TeamGuide({ language, primary = false }: { language: TeamGuideLanguage; primary?: boolean }) {
  const guide = TEAM_GUIDES[language];
  const Heading = primary ? "h1" : "h2";
  const Subheading = primary ? "h2" : "h3";

  return (
    <article lang={language} id="four-person-workflow" className="mx-auto max-w-4xl space-y-8 text-zinc-700">
      <nav aria-label={guide.languagePicker} className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {Object.entries(TEAM_GUIDE_LANGUAGES).map(([key, entry]) => (
          <Link
            key={key}
            href={entry.path}
            hrefLang={key}
            lang={key}
            aria-current={language === key ? "page" : undefined}
            className={language === key ? "font-semibold text-zinc-950" : "underline underline-offset-4"}
          >
            {entry.label}
          </Link>
        ))}
      </nav>
      <header className="space-y-4">
        <Heading className="text-3xl font-semibold text-zinc-950 sm:text-4xl">{guide.title}</Heading>
        <p className="text-base leading-relaxed">{guide.answer}</p>
        <div className="flex flex-wrap items-center gap-4">
          <TeamGuideStoreLink language={language} label={guide.download} />
          <Link href="/#download" className="text-sm underline underline-offset-4">{guide.otherDownloads}</Link>
        </div>
      </header>
      <section className="space-y-4">
        <Subheading className="text-xl font-semibold text-zinc-950">{guide.ownershipHeading}</Subheading>
        <div className="overflow-x-auto rounded-md border border-zinc-200">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-950">
              <tr><th scope="col" className="p-3">{guide.roleLabel}</th><th scope="col" className="p-3">{guide.folderLabel}</th><th scope="col" className="p-3">{guide.handoffLabel}</th></tr>
            </thead>
            <tbody>
              {guide.roles.map((role) => (
                <tr key={role.folder} className="border-t border-zinc-200">
                  <th scope="row" className="p-3 font-medium text-zinc-950">{role.name}</th>
                  <td className="p-3"><code className="text-xs">{role.folder}</code></td>
                  <td className="p-3">{role.handoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed">{guide.sharedFiles}</p>
      </section>
      <section className="space-y-4">
        <Subheading className="text-xl font-semibold text-zinc-950">{guide.setupHeading}</Subheading>
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed">
          {guide.steps.map((step) => (
            <li key={step.title}><strong className="text-zinc-950">{step.title}.</strong> {step.text}</li>
          ))}
        </ol>
        <figure>
          <Image src="/team-project-sync.png" alt={guide.imageAlt} width={1920} height={1080} sizes="(max-width: 900px) 100vw, 896px" className="w-full rounded-md border border-zinc-200" />
          <figcaption className="mt-2 text-sm text-zinc-600">{guide.imageCaption}</figcaption>
        </figure>
      </section>
      <section className="space-y-3">
        <Subheading className="text-xl font-semibold text-zinc-950">{guide.conflictHeading}</Subheading>
        <p className="text-sm leading-relaxed">{guide.conflict}</p>
      </section>
    </article>
  );
}
