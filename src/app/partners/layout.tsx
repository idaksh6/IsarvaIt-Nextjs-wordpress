import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Channel Partner Program",
  description: "Join the Isarva channel partner program and offer business software and digital services to your clients without building your own tech team.",
  keywords: ["channel partner", "business partnership", "IT outsourcing partner", "Isarva Infotech", "digital solutions partner"],
  url: "/partners",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-sans bg-gradient-to-br from-[#EEF2FF] via-[#F0FDF4] to-[#FFF7ED] text-[#1E1B4B] min-h-screen selection:bg-[#6366F1] selection:text-white">
      {children}
    </div>
  );
}
