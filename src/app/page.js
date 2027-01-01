import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ClientsSection from "./components/ClientsSection";
// import WhyChooseUsSection from "./components/WhyChooseUsSection";
import ServicesSection from "./components/ServicesSection";
import ProductsSection from "./components/ProductsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";
import CtaSection from "./components/CtaSection";
import { getHomePageData, getAllHomePageSections } from "./lib/services/home-page-service";
import { getBlogPosts } from "./lib/services/blog-service";
import { fetchPosts } from "./lib/api/wordpress-api";
import { generateMetadata as generateSEOMetadata, generateWebSiteSchema } from "./lib/utils/seo";
import {
  generateEnhancedOrganizationSchema,
} from "./lib/utils/ai-seo-schema";
import JsonLd from "./components/JsonLd";

const _homeMeta = generateSEOMetadata({
  title: "Web & Software Development Company in Mangalore",
  description: "Isarva Infotech builds websites, mobile apps, ERP, CRM and HRMS software for businesses in Mangalore, across India and overseas. Talk to our experts.",
  keywords: [
    "project management software",
    "project management application",
    "project management tool",
    "CRM",
    "CRM Software",
    "Customer Relationship Management",
    "SUPPORT SOFTWARE",
    "Support Software",
    "Help Desk Application",
    "MARINE SERVICE",
    "Marine Service Software",
    "Marine Management System",
    "DISPATCHER PANEL",
    "Dispatcher Software",
    "Dispatch Management Application",
    "WOOCOMMERCE",
    "WooCommerce Development",
    "WooCommerce E-commerce Solutions",
    "DOCUMENT MANAGEMENT SYSTEM",
    "DMS Software",
    "DMS Application",
    "RETAIL BILLING SOFTWARE",
    "Retail Billing Application",
    "POS Software",
    "Website Services",
    "Web Development Application",
    "WordPress Development",
    "WordPress Website Solutions",
    "Cloud Services",
    "Cloud Computing Application",
    "Odoo Apps Support",
    "Odoo Development Services",
    "AI & ML Consulting",
    "AI ML Application Development",
    "Staffing Services",
    "IT Staffing Solutions",
    "Digital Marketing",
    "Statamic Development",
    "Statamic CMS Solutions",
    "Consulting Services",
    "ERP Services",
    "ERP Application Development",
    "Offshore Development",
    "Offshore IT Partner",
    "GPS Tracking",
    "GPS Tracking Software",
    "Vehicle Tracking Application",
    "WordPress Training",
    "Custom Software Development",
    "Scalable Digital Products"
  ],
  url: "/",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export const metadata = {
  ..._homeMeta,
  title: { absolute: "Web & Software Development Company in Mangalore | Isarva" },
  openGraph: {
    ..._homeMeta.openGraph,
    title: "Web & Software Development Company in Mangalore | Isarva",
  },
  twitter: {
    ..._homeMeta.twitter,
    title: "Web & Software Development Company in Mangalore | Isarva",
  },
};

// Revalidate this page every 60 seconds (ISR - Incremental Static Regeneration)
// This prevents API calls on every page load, only rebuilds when cache expires
export const revalidate = 60;

export default async function HomePage() {
  // Fetch WordPress data (cached and revalidated based on settings above)
  const homePageData = await getHomePageData();

  // Fetch blog posts — try WordPress first, fallback to static data
  async function getWordPressBlogPosts() {
    try {
      const wpPosts = await fetchPosts({
        perPage: 3,
        fields: "id,title,slug,excerpt,date,featured_media,categories,link,_links",
        embed: true,
        revalidate: 300,
      });

      if (wpPosts && wpPosts.length > 0) {
        return wpPosts.map((post) => ({
          id: post.id,
          title: post.title?.rendered || "",
          slug: post.slug,
          link: post.link || `https://blog.isarvait.com/${post.slug}/`,
          excerpt: post.excerpt?.rendered?.replace(/<[^>]+>/g, "") || "",
          date: new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
          featuredImage: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
          categoryName: post._embedded?.["wp:term"]?.[0]?.[0]?.name || "Blog",
          categorySlug: post._embedded?.["wp:term"]?.[0]?.[0]?.slug || "blog",
          readTime: `${Math.ceil((post.content?.rendered?.replace(/<[^>]+>/g, "").split(" ").length || 300) / 200)} min read`,
        }));
      }
    } catch (e) {
      // Silently fall back to static posts
    }
    // Fallback to static posts
    return getBlogPosts({ perPage: 3 });
  }

  // Parallelize the rest of the fetching to eliminate waterfalls
  const [sections, blogPosts] = await Promise.all([
    getAllHomePageSections(homePageData),
    getWordPressBlogPosts()
  ]);

  const heroData = sections.hero;
  const servicesData = sections.services;
  const techStackData = sections.techStack;

  // Generate clean, policy-compliant Organization & WebSite schema
  const enhancedOrgSchema = generateEnhancedOrganizationSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <div className="relative min-h-screen">
      {/* JSON-LD Schema */}
      <JsonLd data={enhancedOrgSchema} />
      <JsonLd data={webSiteSchema} />
      <div className="relative">
        <HeroSection data={heroData} />
        <ProductsSection />
        <AboutSection />
        <ClientsSection data={techStackData} />
        {/* <WhyChooseUsSection /> */}
        <ServicesSection data={servicesData} />
        <TestimonialsSection />
        <BlogSection posts={blogPosts} />
        <CtaSection />
      </div>
    </div>
  );
}
