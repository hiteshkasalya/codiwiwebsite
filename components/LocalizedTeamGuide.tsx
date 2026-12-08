import { JsonLd } from "@/components/JsonLd";
import { SubpageLayout } from "@/components/SubpageLayout";
import { TeamGuide } from "@/components/TeamGuide";
import { buildPageMetadata } from "@/lib/metadata";
import { buildArticleSchema } from "@/lib/schema";
import { TEAM_GUIDE_LANGUAGES, TEAM_GUIDE_UPDATED, TEAM_GUIDES, TeamGuideLanguage, teamGuideAlternates } from "@/lib/team-guide";

export function localizedTeamGuideMetadata(language: Exclude<TeamGuideLanguage, "en">) {
  const { path, locale } = TEAM_GUIDE_LANGUAGES[language];
  const { title, searchDescription, answer } = TEAM_GUIDES[language];

  return buildPageMetadata({
    title,
    description: searchDescription,
    ogDescription: answer,
    path,
    type: "article",
    locale,
    languages: teamGuideAlternates(),
  });
}

export function LocalizedTeamGuide({ language }: { language: Exclude<TeamGuideLanguage, "en"> }) {
  const { path } = TEAM_GUIDE_LANGUAGES[language];
  const { title, answer } = TEAM_GUIDES[language];
  return (
    <SubpageLayout breadcrumbs={[{ name: "Codiwi", path: "/" }, { name: title, path }]}>
      <JsonLd data={buildArticleSchema({
        title,
        description: answer,
        path,
        language,
        datePublished: TEAM_GUIDE_UPDATED,
        imagePath: "/team-project-sync.png",
        aboutSoftware: true,
      })} />
      <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8">
        <TeamGuide language={language} primary />
      </div>
    </SubpageLayout>
  );
}
