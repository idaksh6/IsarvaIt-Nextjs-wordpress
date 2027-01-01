import RfidProductClient from "./RfidProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

const _rfidMeta = generateSEOMetadata({
  title: "Industrial UHF RFID Reader",
  description:
    "UHF RFID readers with fast multi-tag reading, IP65 housing, TCP/IP, MQTT, Wi-Fi and 4G. View specifications and request a quote.",
  image: "/products/rfid-reader/RFID.jpg",
  url: "/products/rfid-reader",
  keywords: [
    "UHF RFID Reader",
    "RFID Antennas",
    "Long-Range RFID",
    "Asset Tracking RFID",
    "EPC Gen2 RFID",
    "Industrial RFID Scanner",
  ],
});

export const metadata = {
  ..._rfidMeta,
  title: { absolute: "Industrial UHF RFID Reader | Isarva" },
  openGraph: {
    ..._rfidMeta.openGraph,
    title: "Industrial UHF RFID Reader | Isarva",
  },
  twitter: {
    ..._rfidMeta.twitter,
    title: "Industrial UHF RFID Reader | Isarva",
  },
};

export default function RfidPage() {
  const productSchema = generateHardwareProductSchema({
    name: "Industrial UHF RFID Reader",
    description:
      "UHF RFID readers with fast multi-tag reading, IP65 housing, TCP/IP, MQTT, Wi-Fi and 4G. View specifications and request a quote.",
    image: "/products/rfid-reader/RFID.jpg",
    url: "/products/rfid-reader",
    category: "Industrial RFID Hardware",
    keywords: [
      "UHF RFID Reader",
      "RFID Antennas",
      "Long-Range RFID",
      "Asset Tracking RFID",
      "EPC Gen2 RFID",
      "Industrial RFID Scanner",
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
      <RfidProductClient />
    </>
  );
}
