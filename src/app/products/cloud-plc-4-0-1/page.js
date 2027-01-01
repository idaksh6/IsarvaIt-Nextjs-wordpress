import CloudPlcProductClient from "./CloudPlcProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Cloud PLC 4.0 | Industrial Edge Controller",
  description:
    "Programmable Cloud PLC edge controller with isolated I/O, Modbus RTU/TCP, MQTT, WiFi/4G, and OPC support. OEM & custom SCADA solutions.",
  image: "/products/cloud-plc/cloud-plc-og.jpg",
  url: "/products/cloud-plc-4-0-1",
  keywords: [
    "Cloud PLC",
    "Industrial Edge Controller",
    "PLC 4.0",
    "Modbus RTU TCP",
    "MQTT Controller",
    "IIoT Gateway",
    "Industrial Automation",
  ],
});

export default function CloudPlcPage() {
  const productSchema = generateHardwareProductSchema({
    name: "Cloud PLC 4.0 Industrial Edge Controller",
    description:
      "Programmable Cloud PLC edge controller with isolated I/O, Modbus RTU/TCP, MQTT, WiFi/4G, and OPC support. OEM & custom SCADA solutions.",
    image: "/products/cloud-plc/cloud-plc-og.jpg",
    url: "/products/cloud-plc-4-0-1",
    category: "Industrial Automation Controller",
    keywords: [
      "Cloud PLC",
      "Industrial Edge Controller",
      "PLC 4.0",
      "Modbus RTU TCP",
      "MQTT Controller",
      "IIoT Gateway",
      "Industrial Automation",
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
      <CloudPlcProductClient />
    </>
  );
}
