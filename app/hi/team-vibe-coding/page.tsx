import { LocalizedTeamGuide, localizedTeamGuideMetadata } from "@/components/LocalizedTeamGuide";

export const metadata = localizedTeamGuideMetadata("hi");

export default function HindiTeamGuidePage() {
  return <LocalizedTeamGuide language="hi" />;
}
