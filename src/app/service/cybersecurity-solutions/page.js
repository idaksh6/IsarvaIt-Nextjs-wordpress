import CybersecurityPremium from "./CybersecurityPremium";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

const _cyberMeta = generateSEOMetadata({
  title: "VAPT & DPDP Compliance Services",
  description:
    "Web, app, API, cloud and network security testing, DPDP compliance support and incident response from Isarva. Request a security assessment.",
  image: "/cybersecurity_hero_banner.jpg",
  url: "/service/cybersecurity-solutions",
  keywords: [
    "cybersecurity services",
    "VAPT",
    "penetration testing",
    "vulnerability assessment",
    "DPDP compliance",
    "data privacy",
    "web application security",
    "cloud security",
    "network security",
    "incident response",
    "managed security",
    "vCISO",
  ],
});

export const metadata = {
  ..._cyberMeta,
  title: { absolute: "VAPT & DPDP Compliance Services | Isarva" },
  openGraph: {
    ..._cyberMeta.openGraph,
    title: "VAPT & DPDP Compliance Services | Isarva",
  },
  twitter: {
    ..._cyberMeta.twitter,
    title: "VAPT & DPDP Compliance Services | Isarva",
  },
};

export default function CybersecurityPage() {
  return <CybersecurityPremium />;
}