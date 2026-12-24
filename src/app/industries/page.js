import { industriesData } from "../lib/data/industries-data";
import IndustriesListClient from "./IndustriesListClient";
import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "IT Solutions by Industry",
  description: "Software solutions for banking, healthcare, education, insurance, manufacturing, media, BPO and restaurants. See how Isarva can help your sector.",
  keywords: ["industries", "verticals", "banking IT", "healthcare software", "education technology", "manufacturing solution"],
  url: "/industries",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function IndustriesPage() {
  const visibleIndustries = industriesData.filter((i) => !i.hidden);
  return <IndustriesListClient industriesData={visibleIndustries} />;
}
