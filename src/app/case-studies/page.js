import CaseStudiesClient from "./CaseStudiesClient";
import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Software & Web Case Studies",
  description: "Read how Isarva Infotech solved real problems in HR, payroll, support workflows, UI/UX design and bank domain migration for our clients.",
  keywords: ["case studies", "client success", "business transformation", "software results", "Isarva projects"],
  url: "/case-studies",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
