import SupportSystemCaseStudyClient from "./SupportSystemCaseStudyClient";
import {
  generateMetadata as generateSEOMetadata,
  generateCaseStudySchema,
  generateBreadcrumbListSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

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
  const articleSchema = generateCaseStudySchema({
    title: "Transforming a Web Design Company with Isarva Support System",
    description: "How Isarva Support System helped a web design company replace manual tracking with a structured, data-driven project and ticket workflow.",
    url: "/case-studies/support-system-case-study",
    image: "/isarva-og.jpg",
    datePublished: "2026-05-13",
    dateModified: "2026-12-24",
  });
  const breadcrumbSchema = generateBreadcrumbListSchema([
    { name: "Home", url: "/" },
    { name: "Case Studies", url: "/case-studies" },
    { name: "Support System Case Study", url: "/case-studies/support-system-case-study" },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <SupportSystemCaseStudyClient />
    </>
  );
}
