import HrmsCaseStudyClient from "./HrmsCaseStudyClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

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
  return <HrmsCaseStudyClient />;
}
