import { servicesData } from "../lib/data/services-data";
import ServicesListClient from "./ServicesListClient";
import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "IT & Software Development Services",
  description: "Website, mobile app, ERP, cloud, AI, cybersecurity and digital marketing services from Isarva Infotech. Compare services and discuss your project.",
  keywords: ["IT services", "web development", "cloud services", "digital marketing", "ERP", "CRM", "consulting"],
  url: "/services",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function ServicesPage() {
  return <ServicesListClient servicesData={servicesData} />;
}
