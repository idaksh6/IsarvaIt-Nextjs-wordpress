import BiometricProductClient from "./BiometricProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Biometric Authentication for PLC & HMI | Isarva",
  description:
    "Industrial Biometric Authentication System with fingerprint scanning for PLC, SCADA, and HMI. Supports Modbus RTU/TCP & encrypted logs.",
  image: "/products/biometric-authentication/biometric-authentication-og.jpg",
  url: "/products/biometric-authentication",
  keywords: [
    "Biometric Authentication",
    "Industrial Access Control",
    "PLC Biometrics",
    "HMI Security",
    "Fingerprint Scanner RS485",
    "Modbus Access Control",
    "Industrial Fingerprint Reader",
  ],
});

export default function BiometricPage() {
  const productSchema = generateHardwareProductSchema({
    name: "Biometric Authentication System for PLC & HMI",
    description:
      "Industrial Biometric Authentication System with fingerprint scanning for PLC, SCADA, and HMI. Supports Modbus RTU/TCP & encrypted logs.",
    image: "/products/biometric-authentication/biometric-authentication-og.jpg",
    url: "/products/biometric-authentication",
    category: "Industrial Access Control",
    keywords: [
      "Biometric Authentication",
      "Industrial Access Control",
      "PLC Biometrics",
      "HMI Security",
      "Fingerprint Scanner RS485",
      "Modbus Access Control",
      "Industrial Fingerprint Reader",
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
      <BiometricProductClient />
    </>
  );
}
