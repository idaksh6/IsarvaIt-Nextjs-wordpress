import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "IT Internship in Mangalore",
  description: "Join the Isarva Infotech internship programme for hands-on work on real software and web projects with mentoring. See tracks and how to apply.",
  keywords: ["internship", "tech internship", "software developer internship", "student programs", "career launch", "Isarva internship"],
  url: "/internships",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function InternshipsLayout({ children }) {
  return <>{children}</>;
}
