import { LocalizedTeamGuide, localizedTeamGuideMetadata } from "@/components/LocalizedTeamGuide";

export const metadata = localizedTeamGuideMetadata("es");

export default function SpanishTeamGuidePage() {
  return <LocalizedTeamGuide language="es" />;
}
