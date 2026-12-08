import { LocalizedTeamGuide, localizedTeamGuideMetadata } from "@/components/LocalizedTeamGuide";

export const metadata = localizedTeamGuideMetadata("ja");

export default function JapaneseTeamGuidePage() {
  return <LocalizedTeamGuide language="ja" />;
}
