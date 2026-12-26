import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "White-Label Development Partner",
  description: "White-label web and software development for agencies, with confidential delivery under your brand. Talk to Isarva about your next project.",
  keywords: ["white label", "agency partnership", "IT outsourcing", "software outsourcing", "confidential tech partner"],
  url: "/white-label-agency-partnerships",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function WhiteLabelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
