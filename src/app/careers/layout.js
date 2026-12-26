import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

const _careersMeta = generateSEOMetadata({
  title: "IT Jobs in Bangalore & Mangalore",
  description: "See open software, testing, AI, DevOps and business roles at Isarva Infotech. Read the requirements and apply for the job that fits you.",
  keywords: ["careers", "jobs", "IT jobs", "hiring", "work at Isarva", "software engineering jobs"],
  url: "/careers",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export const metadata = {
  ..._careersMeta,
  title: { absolute: "IT Jobs in Bangalore & Mangalore | Isarva Careers" },
  openGraph: {
    ..._careersMeta.openGraph,
    title: "IT Jobs in Bangalore & Mangalore | Isarva Careers",
  },
  twitter: {
    ..._careersMeta.twitter,
    title: "IT Jobs in Bangalore & Mangalore | Isarva Careers",
  },
};

export default function CareersLayout({ children }) {
  return <>{children}</>;
}
