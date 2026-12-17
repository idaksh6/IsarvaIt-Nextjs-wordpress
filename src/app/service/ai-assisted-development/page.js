import AIAssistedDevClient from "./AIAssistedDevClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "AI-Assisted Website Development | Design to Live WordPress Site",
  description:
    "Turn approved designs into polished, editable WordPress websites faster. Isarva Infotech pairs experienced engineers with intelligent tooling and human sign-off at every release.",
  image: "/isarva-og.jpg",
  url: "/service/ai-assisted-development",
  keywords: [
    "AI-assisted development",
    "AI-assisted WordPress development",
    "Figma to WordPress",
    "custom WordPress development",
    "AI web development company",
    "Isarva Infotech",
  ],
});

export default function AIAssistedDevelopmentPage() {
  return <AIAssistedDevClient />;
}
