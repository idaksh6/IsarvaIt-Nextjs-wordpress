import SupportSystemCaseStudyClient from "./SupportSystemCaseStudyClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

const _caseMeta = generateSEOMetadata({
  title: "Support System Case Study: Web Agency",
  description: "How Isarva Support System helped a web design company replace manual tracking with a structured, data-driven project and ticket workflow.",
  url: "/case-studies/support-system-case-study",
  noIndex: false,
});

export const metadata = {
  ..._caseMeta,
  title: { absolute: "Support System Case Study: Web Agency | Isarva" },
  openGraph: {
    ..._caseMeta.openGraph,
    title: "Support System Case Study: Web Agency | Isarva",
  },
  twitter: {
    ..._caseMeta.twitter,
    title: "Support System Case Study: Web Agency | Isarva",
  },
};

export default function SupportSystemCaseStudyPage() {
  return <SupportSystemCaseStudyClient />;
}
