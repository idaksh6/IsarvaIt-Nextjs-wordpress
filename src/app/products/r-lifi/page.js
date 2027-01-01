import RLiFiProductClient from "./RLiFiProductClient";
import JsonLd from "../../components/JsonLd";
import {
  generateMetadata as generateSEOMetadata,
  generateHardwareProductSchema,
} from "../../lib/utils/seo";

const _rlifiMeta = generateSEOMetadata({
  title: "R-LiFi Optical Wireless Data System",
  description:
    "R-LiFi sends data using light for secure, high-speed, RF-free communication that is immune to electromagnetic interference. Enquire now.",
  image: "/products/r-lifi/lifi-hardware.png",
  url: "/products/r-lifi",
  keywords: [
    "R-LiFi",
    "Visible Light Communication",
    "Optical Wireless",
    "RF-Free Wireless",
    "Light Fidelity",
    "Underwater Optical Modem",
    "Secure Wireless Communication",
  ],
});

export const metadata = {
  ..._rlifiMeta,
  title: { absolute: "R-LiFi Optical Wireless Data System | Isarva" },
  openGraph: {
    ..._rlifiMeta.openGraph,
    title: "R-LiFi Optical Wireless Data System | Isarva",
  },
  twitter: {
    ..._rlifiMeta.twitter,
    title: "R-LiFi Optical Wireless Data System | Isarva",
  },
};

export default function RLiFiPage() {
  const productSchema = generateHardwareProductSchema({
    name: "R-LiFi Optical Wireless Data System",
    description:
      "R-LiFi sends data using light for secure, high-speed, RF-free communication that is immune to electromagnetic interference. Enquire now.",
    image: "/products/r-lifi/lifi-hardware.png",
    url: "/products/r-lifi",
    category: "Optical Wireless Communication",
    keywords: [
      "R-LiFi",
      "Visible Light Communication",
      "Optical Wireless",
      "RF-Free Wireless",
      "Light Fidelity",
      "Underwater Optical Modem",
      "Secure Wireless Communication",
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
      <RLiFiProductClient />
    </>
  );
}
