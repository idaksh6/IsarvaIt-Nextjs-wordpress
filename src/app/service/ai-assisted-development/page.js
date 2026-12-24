import AIAssistedDevClient from "./AIAssistedDevClient";
import {
  generateMetadata as generateSEOMetadata,
  generateServiceSchema,
  generateServiceBreadcrumbSchema,
} from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";

const _aiDevMeta = generateSEOMetadata({
  title: "AI-Assisted WordPress Website Development",
  description:
    "Turn approved designs into editable WordPress websites faster, with experienced engineers reviewing every release. Share your design.",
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

export const metadata = {
  ..._aiDevMeta,
  title: { absolute: "AI-Assisted WordPress Website Development | Isarva" },
  openGraph: {
    ..._aiDevMeta.openGraph,
    title: "AI-Assisted WordPress Website Development | Isarva",
  },
  twitter: {
    ..._aiDevMeta.twitter,
    title: "AI-Assisted WordPress Website Development | Isarva",
  },
};

export default function AIAssistedDevelopmentPage() {
  const service = {
    slug: "ai-assisted-development",
    title: "AI-Assisted Website Development",
    description:
      "Turn approved designs into editable WordPress websites faster, with experienced engineers reviewing every release. Share your design.",
    keywords: [
      "AI-assisted development",
      "AI-assisted WordPress development",
      "Figma to WordPress",
      "custom WordPress development",
      "AI web development company",
    ],
  };

  return (
    <>
      <JsonLd data={generateServiceSchema(service)} />
      <JsonLd data={generateServiceBreadcrumbSchema(service)} />
      <AIAssistedDevClient />
    </>
  );
}
