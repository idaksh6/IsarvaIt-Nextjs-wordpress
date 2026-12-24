import GokarnanathBankCaseStudyClient from "./GokarnanathBankCaseStudyClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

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
  return <GokarnanathBankCaseStudyClient />;
}
