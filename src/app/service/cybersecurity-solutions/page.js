import CybersecurityPremium from "./CybersecurityPremium";
import {
  generateMetadata as generateSEOMetadata,
  generateServiceSchema,
  generateServiceBreadcrumbSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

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
  const service = {
    slug: "cybersecurity-solutions",
    title: "Cybersecurity Solutions",
    description:
      "Web, app, API, cloud and network security testing, DPDP compliance support and incident response from Isarva. Request a security assessment.",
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
  };

  return (
    <>
      <JsonLd data={generateServiceSchema(service)} />
      <JsonLd data={generateServiceBreadcrumbSchema(service)} />
      <CybersecurityPremium />
    </>
  );
}