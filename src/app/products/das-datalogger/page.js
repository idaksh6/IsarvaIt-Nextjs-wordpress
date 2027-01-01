import DasDataloggerClient from "./DasDataloggerClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "DAS Datalogger | 64-Channel Data Logger",
  description:
    "Comprehensive Data Acquisition System (DAS) Data Logger for real-time data collection, monitoring, 64-channel parameter logging, and IoT integration.",
  image: "/products/rdl-product/das-with-display-og.jpg",
  url: "/products/das-datalogger",
  keywords: [
    "DAS Datalogger",
    "Data Acquisition System",
    "Industrial Datalogger",
    "64 Channel Logger",
    "Modbus Data Logger",
    "Real-Time Parameter Monitoring",
  ],
});

export default function DasDataloggerPage() {
  const productSchema = generateHardwareProductSchema({
    name: "DAS Datalogger (64-Channel Data Logger)",
    description:
      "Comprehensive Data Acquisition System (DAS) Data Logger for real-time data collection, monitoring, 64-channel parameter logging, and IoT integration.",
    image: "/products/rdl-product/das-with-display-og.jpg",
    url: "/products/das-datalogger",
    category: "Industrial Data Acquisition",
    keywords: [
      "DAS Datalogger",
      "Data Acquisition System",
      "Industrial Datalogger",
      "64 Channel Logger",
      "Modbus Data Logger",
      "Real-Time Parameter Monitoring",
    ],
  });

  return (
    <>
      <JsonLd data={productSchema} />
      {/* Apply before paint so header never runs blur/transition path */}
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.add("rdl-scroll-stable");`,
        }}
      />
      <DasDataloggerClient />
    </>
  );
}
