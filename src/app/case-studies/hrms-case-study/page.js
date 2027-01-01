import HrmsCaseStudyClient from "./HrmsCaseStudyClient";
import {
  generateMetadata as generateSEOMetadata,
  generateCaseStudySchema,
  generateBreadcrumbListSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

const _caseMeta = generateSEOMetadata({
  title: "HRMS Case Study: Construction Payroll",
  description: "How Isarva HRMS replaced manual Excel work with automated HR and payroll for a construction company. See the problem, solution and results.",
  url: "/case-studies/hrms-case-study",
  noIndex: false,
});

export const metadata = {
  ..._caseMeta,
  title: { absolute: "HRMS Case Study: Construction Payroll | Isarva" },
  openGraph: {
    ..._caseMeta.openGraph,
    title: "HRMS Case Study: Construction Payroll | Isarva",
  },
  twitter: {
    ..._caseMeta.twitter,
    title: "HRMS Case Study: Construction Payroll | Isarva",
  },
};

export default function HrmsCaseStudyPage() {
  const articleSchema = generateCaseStudySchema({
    title: "Transforming Construction Workforce Management",
    description: "How Isarva HRMS replaced manual Excel work with automated HR and payroll for a construction company. See the problem, solution and results.",
    url: "/case-studies/hrms-case-study",
    image: "/isarva-og.jpg",
    datePublished: "2026-05-13",
    dateModified: "2026-12-24",
  });
  const breadcrumbSchema = generateBreadcrumbListSchema([
    { name: "Home", url: "/" },
    { name: "Case Studies", url: "/case-studies" },
    { name: "HRMS Case Study", url: "/case-studies/hrms-case-study" },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <HrmsCaseStudyClient />
    </>
  );
}
