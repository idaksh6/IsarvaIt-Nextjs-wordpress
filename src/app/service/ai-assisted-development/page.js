import AIAssistedDevClient from "./AIAssistedDevClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "AI-Assisted Development Services | Figma to WordPress & Custom Web Builds",
  description:
    "Turn Figma designs and ideas into production-ready WordPress websites faster. Isarva Infotech combines Figma MCP, multi-agent engineering, ACF/custom themes, and 5-viewport browser QA.",
  image: "/isarva-og.jpg",
  url: "/service/ai-assisted-development",
  keywords: [
    "AI-assisted development",
    "AI-assisted WordPress development",
    "Figma to WordPress",
    "Figma MCP integration",
    "custom WordPress theme development",
    "ACF dynamic content",
    "AI software engineering",
    "browser-tested WordPress delivery",
    "Isarva Infotech",
  ],
});

export default function AIAssistedDevelopmentPage() {
  return <AIAssistedDevClient />;
}
