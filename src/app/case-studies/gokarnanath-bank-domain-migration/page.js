import GokarnanathBankCaseStudyClient from "./GokarnanathBankCaseStudyClient";
import {
  generateMetadata as generateSEOMetadata,
  generateCaseStudySchema,
  generateBreadcrumbListSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

const _caseMeta = generateSEOMetadata({
  title: "Bank Domain Migration to .bank.in",
  description: "How Isarva moved Gokarnanath Bank from a .com domain to .bank.in in line with RBI and IDRBT guidelines. Read the steps and the outcome.",
  url: "/case-studies/gokarnanath-bank-domain-migration",
  noIndex: false,
});

export const metadata = {
  ..._caseMeta,
  title: { absolute: "Bank Domain Migration to .bank.in | Case Study" },
  openGraph: {
    ..._caseMeta.openGraph,
    title: "Bank Domain Migration to .bank.in | Case Study",
  },
  twitter: {
    ..._caseMeta.twitter,
    title: "Bank Domain Migration to .bank.in | Case Study",
  },
};

export default function GokarnanathBankCaseStudyPage() {
  const articleSchema = generateCaseStudySchema({
    title: "Migration of Gokarnanath Bank Domain from .com to .bank.in",
    description: "How Isarva moved Gokarnanath Bank from a .com domain to .bank.in in line with RBI and IDRBT guidelines. Read the steps and the outcome.",
    url: "/case-studies/gokarnanath-bank-domain-migration",
    image: "/isarva-og.jpg",
    datePublished: "2026-08-11",
    dateModified: "2026-12-24",
  });
  const breadcrumbSchema = generateBreadcrumbListSchema([
    { name: "Home", url: "/" },
    { name: "Case Studies", url: "/case-studies" },
    { name: "Gokarnanath Bank Domain Migration", url: "/case-studies/gokarnanath-bank-domain-migration" },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <GokarnanathBankCaseStudyClient />
    </>
  );
}
