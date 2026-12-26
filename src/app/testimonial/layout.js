import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Client Testimonials & Reviews",
  description: "Read what clients say about working with Isarva Infotech on websites, business software and digital projects, in their own words.",
  keywords: ["testimonials", "client reviews", "success stories", "Isarva feedback", "customer reviews"],
  url: "/testimonial",
  image: "https://www.isarvait.com/images/testimonial_og_image.png",
});

export default function TestimonialLayout({ children }) {
  return <>{children}</>;
}
