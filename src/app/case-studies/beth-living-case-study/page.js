import BethLivingCaseStudyClient from "./BethLivingCaseStudyClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

const _caseMeta = generateSEOMetadata({
  title: "UI/UX Redesign Case Study: Beth Living",
  description: "How a UI/UX redesign and performance work by Isarva helped Beth Living achieve a 49% increase in leads. Read the challenge and approach.",
  url: "/case-studies/beth-living-case-study",
  noIndex: false,
});

export const metadata = {
  ..._caseMeta,
  title: { absolute: "UI/UX Redesign Case Study: Beth Living | Isarva" },
  openGraph: {
    ..._caseMeta.openGraph,
    title: "UI/UX Redesign Case Study: Beth Living | Isarva",
  },
  twitter: {
    ..._caseMeta.twitter,
    title: "UI/UX Redesign Case Study: Beth Living | Isarva",
  },
};

export default function BethLivingCaseStudyPage() {
  return <BethLivingCaseStudyClient />;
}
