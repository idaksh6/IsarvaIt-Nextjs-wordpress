import VibrationProductClient from "./VibrationProductClient";
import { generateMetadata as generateSEOMetadata } from "../../lib/utils/seo";

const _vibrationMeta = generateSEOMetadata({
  title: "3-Axis Vibration Sensor for Maintenance",
  description:
    "Measure vibration velocity, acceleration, displacement and temperature for predictive maintenance. View specifications and request a quote.",
  image: "/products/vibration-sensor/vibration-sensor-og.jpg",
  url: "/products/vibration-sensor",
  keywords: [
    "Vibration Sensor",
    "3-Axis Vibration Sensor",
    "Predictive Maintenance",
    "Bearing Condition Monitoring",
    "Industrial Temperature Probe",
    "Modbus RS485 Sensor",
  ],
});

export const metadata = {
  ..._vibrationMeta,
  title: { absolute: "3-Axis Vibration Sensor for Maintenance | Isarva" },
  openGraph: {
    ..._vibrationMeta.openGraph,
    title: "3-Axis Vibration Sensor for Maintenance | Isarva",
  },
  twitter: {
    ..._vibrationMeta.twitter,
    title: "3-Axis Vibration Sensor for Maintenance | Isarva",
  },
};

export default function VibrationPage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.add("rdl-scroll-stable");`,
        }}
      />
      <VibrationProductClient />
    </>
  );
}
