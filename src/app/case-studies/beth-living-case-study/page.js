import BethLivingCaseStudyClient from "./BethLivingCaseStudyClient";
import {
  generateMetadata as generateSEOMetadata,
  generateCaseStudySchema,
  generateBreadcrumbListSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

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
  const articleSchema = generateCaseStudySchema({
    title: "Beth Living achieves 49% increase in leads through UI/UX redesign",
    description: "How a UI/UX redesign and performance work by Isarva helped Beth Living achieve a 49% increase in leads. Read the challenge and approach.",
    url: "/case-studies/beth-living-case-study",
    image: "/isarva-og.jpg",
    datePublished: "2026-05-13",
    dateModified: "2026-12-24",
  });
  const breadcrumbSchema = generateBreadcrumbListSchema([
    { name: "Home", url: "/" },
    { name: "Case Studies", url: "/case-studies" },
    { name: "Beth Living Case Study", url: "/case-studies/beth-living-case-study" },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <BethLivingCaseStudyClient />
    </>
  );
}
