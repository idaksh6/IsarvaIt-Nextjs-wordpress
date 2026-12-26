import { productsData } from "../lib/data/products-data";
import ProductsListClient from "./ProductsListClient.jsx";
import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";

export const metadata = generateSEOMetadata({
  title: "Business Software Products",
  description: "Explore HRMS, CRM, billing, support, restaurant POS, LMS and inventory software from Isarva Infotech. Find the right product and request a demo.",
  keywords: ["business software", "HRMS", "CRM", "ERP", "software solutions", "enterprise software"],
  url: "/products",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function ProductsPage() {
  return <ProductsListClient productsData={productsData} />;
}
