import RdlProductClient from "./RdlProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

const _dataLoggerMeta = generateSEOMetadata({
  title: "Industrial IoT Data Logger & Gateway",
  description:
    "Data logger with isolated I/O, Modbus RTU/TCP, MQTT, 4G and IP65 options, plus custom OEM builds. Download details or enquire.",
  image: "/products/rdl-product/data-logger-og.jpg",
  url: "/products/data-logger-iiot-4-0-1",
  keywords: [
    "Data Logger IIoT",
    "Industrial IoT Gateway",
    "4G LTE Data Logger",
    "Modbus MQTT Datalogger",
    "Flame-proof Data Logger",
    "Remote Telemetry Unit",
  ],
});

export const metadata = {
  ..._dataLoggerMeta,
  title: { absolute: "Industrial IoT Data Logger & Gateway | Isarva" },
  openGraph: {
    ..._dataLoggerMeta.openGraph,
    title: "Industrial IoT Data Logger & Gateway | Isarva",
  },
  twitter: {
    ..._dataLoggerMeta.twitter,
    title: "Industrial IoT Data Logger & Gateway | Isarva",
  },
};

export default function RdlProductPage() {
  const productSchema = generateHardwareProductSchema({
    name: "Industrial IoT Data Logger & Gateway (IIoT 4.0)",
    description:
      "Data logger with isolated I/O, Modbus RTU/TCP, MQTT, 4G and IP65 options, plus custom OEM builds. Download details or enquire.",
    image: "/products/rdl-product/data-logger-og.jpg",
    url: "/products/data-logger-iiot-4-0-1",
    category: "Industrial IoT Gateway",
    keywords: [
      "Data Logger IIoT",
      "Industrial IoT Gateway",
      "4G LTE Data Logger",
      "Modbus MQTT Datalogger",
      "Flame-proof Data Logger",
      "Remote Telemetry Unit",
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
      <RdlProductClient />
    </>
  );
}
