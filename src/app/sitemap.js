import { productsData } from './lib/data/products-data';
import { servicesData } from './lib/data/services-data';
import { industriesData } from './lib/data/industries-data';
import { jobsData } from './lib/data/jobsData';

// Product slugs that live under /products/<slug> instead of /product/<slug>
const PLURAL_PRODUCT_SLUGS = new Set([
  'hmi-display-board',
  'data-logger-iiot-4-0-1',
  'rfid-reader',
  'r-lifi',
  'vibration-sensor',
]);

export default function sitemap() {
  const baseUrl = 'https://www.isarvait.com';

  // Static & standalone indexable pages (excludes /blog 308 redirect and /thank-you)
  const routes = [
    '',
    '/about',
    '/contact',
    '/careers',
    '/internships',
    '/products',
    '/services',
    '/industries',
    '/case-studies',
    '/case-studies/gokarnanath-bank-domain-migration',
    '/case-studies/beth-living-case-study',
    '/case-studies/hrms-case-study',
    '/case-studies/support-system-case-study',
    '/testimonial',
    '/quality-policy',
    '/referral-program',
    '/partners',
    '/white-label-agency-partnerships',
    '/privacy-policy',
    '/service/cybersecurity-solutions',
    '/product/hrms-software/hrms-pricing',
    '/products/data-logger-iiot-4-0-1',
    '/products/hmi-display-board',
    '/products/rfid-reader',
    '/products/r-lifi',
    '/products/vibration-sensor',
    '/products/cloud-plc-4-0-1',
    '/products/das-datalogger',
    '/products/data-acquisition-system',
    '/products/biometric-authentication',
  ].map((route) => ({
    // Next does not XML-escape sitemap URLs, so keep "&" safe
    url: `${baseUrl}${route}`.replace(/&/g, '&amp;'),
  }));

  // Dynamic product pages (/product/<slug>)
  const products = productsData
    .filter(
      (product) =>
        !product.slug?.includes('-staging') &&
        !product.slug?.includes('-old') &&
        !product.noIndex &&
        !PLURAL_PRODUCT_SLUGS.has(product.slug)
    )
    .map((product) => ({
      url: `${baseUrl}/product/${product.slug}`,
    }));

  // Dynamic service pages
  const services = servicesData
    .filter((service) => !service.slug?.includes('-staging') && !service.noIndex)
    .map((service) => ({
      url: `${baseUrl}/service/${service.slug}`,
    }));

  // Dynamic industry pages
  const industries = industriesData
    .filter((industry) => !industry.noIndex && !industry.hidden)
    .map((industry) => ({
      url: `${baseUrl}/industry/${industry.slug}`,
    }));

  // Dynamic career pages
  const careers = jobsData.map((job) => ({
    url: `${baseUrl}/career/${job.slug}`,
  }));

  // Deduplicate URLs in case a standalone route also appears in data arrays
  const seen = new Set();
  return [...routes, ...products, ...services, ...industries, ...careers].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
