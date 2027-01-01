import { notFound } from "next/navigation";
import { getProductBySlug, getAllProductSlugs, productsData } from "../../lib/data/products-data";
import ProductDetailClient from "./ProductDetailClient";
import JsonLd from "../../components/JsonLd";
import LocalSupportSection from "../../components/LocalSupportSection";
import { ASSETFLOW_FAQS } from "../../lib/data/assetflow-faqs";
import MobileAppDevelopment from "./MobileAppDevelopment";
import WhatsAppCRMSoftware from "./WhatsAppCRMSoftware";
import IsarvaFaceAttendance from "./IsarvaFaceAttendance";
import {
  generateProductMetadata,
  generateProductSchema,
  generateBreadcrumbSchema,
} from "../../lib/utils/seo";

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({
    slug: slug,
  }));
}

// Force static rendering for all product pages
export const dynamic = 'force-static';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }



  return generateProductMetadata(product);
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const productSchema = generateProductSchema(product);
  const breadcrumbSchema = generateBreadcrumbSchema(product);
  const jsonLd = (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );

  if (slug === "mobile-app-development") {
    return (
      <>
        {jsonLd}
        <MobileAppDevelopment />
        <LocalSupportSection slug={slug} />
      </>
    );
  }

  if (slug === "whatsapp-crm-software") {
    return (
      <>
        {jsonLd}
        <WhatsAppCRMSoftware />
        <LocalSupportSection slug={slug} />
      </>
    );
  }

  if (slug === "isarva-face-attendance") {
    return (
      <>
        {jsonLd}
        <IsarvaFaceAttendance product={product} allProducts={productsData} />
      </>
    );
  }

  // Get related products (3 random products excluding current, prioritizing same category)
  const isHidden = (p) => p.slug.includes("staging") || p.slug.includes("-old") || p.slug === "bill-soft" || p.category === "Industrial IoT" || p.noIndex === true;
  
  const sameCategory = productsData.filter(p => p.slug !== product.slug && p.category === product.category && !isHidden(p));
  const otherProducts = productsData.filter(p => p.slug !== product.slug && p.category !== product.category && !isHidden(p));
  const relatedProducts = [...sameCategory, ...otherProducts]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  const faqSchema =
    slug === "asset-management-software"
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ASSETFLOW_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <>
      {jsonLd}
      <JsonLd data={faqSchema} />
      <ProductDetailClient 
        product={product} 
        relatedProducts={relatedProducts}
        allProducts={productsData}
      />
      <LocalSupportSection slug={slug} />
    </>
  );
}
