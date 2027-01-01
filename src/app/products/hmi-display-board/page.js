import HmiProductClient from "./HmiProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "HMI & Display Board | Industrial HMI | Isarva",
  description:
    "Industrial HMI and display boards for plant floor monitoring and control, with standee and panel mount models and SCADA, .NET, QT and web app support.",
  image: "/products/hmi-display-board/hmi-scada-runtime.png",
  url: "/products/hmi-display-board",
  keywords: [
    "HMI Display Board",
    "Industrial HMI",
    "Touchscreen HMI",
    "Andon Display",
    "Plant Floor Display",
    "WinCC RT SCADA",
    "Paperless Quality Checklist",
  ],
});

export default function HmiPage() {
  const productSchema = generateHardwareProductSchema({
    name: "Industrial HMI & Display Board",
    description:
      "Industrial HMI and display boards for plant floor monitoring and control, with standee and panel mount models and SCADA, .NET, QT and web app support.",
    image: "/products/hmi-display-board/hmi-scada-runtime.png",
    url: "/products/hmi-display-board",
    category: "Industrial HMI Display",
    keywords: [
      "HMI Display Board",
      "Industrial HMI",
      "Touchscreen HMI",
      "Andon Display",
      "Plant Floor Display",
      "WinCC RT SCADA",
      "Paperless Quality Checklist",
    ],
  });

  return (
    <>
      <JsonLd data={productSchema} />
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.add("rdl-scroll-stable");`,
        }}
      />
      <HmiProductClient />
    </>
  );
}
