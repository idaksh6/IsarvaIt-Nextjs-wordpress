"use client";

import { usePathname } from "next/navigation";
import JsonLd from "./JsonLd";
import { generateBreadcrumbListSchema } from "../lib/utils/seo";

// Pages that do not output their own breadcrumb data.
// Each entry is [path, name]; parents are listed first.
const PRODUCTS = ["/products", "Products"];
const PAGES = {
  "/careers": [["/careers", "Careers"]],
  "/internships": [["/internships", "Internships"]],
  "/products": [PRODUCTS],
  "/services": [["/services", "Services"]],
  "/industries": [["/industries", "Industries"]],
  "/case-studies": [["/case-studies", "Case Studies"]],
  "/testimonial": [["/testimonial", "Testimonials"]],
  "/quality-policy": [["/quality-policy", "Quality Policy"]],
  "/referral-program": [["/referral-program", "Referral Program"]],
  "/partners": [["/partners", "Partners"]],
  "/white-label-agency-partnerships": [["/white-label-agency-partnerships", "White Label Agency Partnerships"]],
  "/privacy-policy": [["/privacy-policy", "Privacy Policy"]],
  ...Object.fromEntries(
    [
      ["data-logger-iiot-4-0-1", "IIoT 4.0 Data Logger"],
      ["hmi-display-board", "HMI & Display Board"],
      ["rfid-reader", "RFID Reader"],
      ["r-lifi", "R-LiFi"],
      ["vibration-sensor", "Vibration Sensor"],
      ["cloud-plc-4-0-1", "Cloud PLC 4.0"],
      ["das-datalogger", "DAS Datalogger"],
      ["data-acquisition-system", "Data Acquisition System"],
      ["biometric-authentication", "Biometric Authentication"],
    ].map(([slug, name]) => [`/products/${slug}`, [PRODUCTS, [`/products/${slug}`, name]]])
  ),
  ...Object.fromEntries(
    [
      ["hrms-software", "HRMS Software", "hrms-pricing"],
      ["crm-software", "CRM Software", "crm-pricing"],
      ["support-software", "Support Software", "support-pricing"],
      ["bill-soft", "BillSoft", "billsoft-pricing"],
      ["woocommerce-development", "WooCommerce Development", "woocommerce-pricing"],
    ].map(([slug, name, pricing]) => [
      `/product/${slug}/${pricing}`,
      [PRODUCTS, [`/product/${slug}`, name], [`/product/${slug}/${pricing}`, "Pricing"]],
    ])
  ),
};

export default function RouteBreadcrumbs() {
  const crumbs = PAGES[usePathname()];
  if (!crumbs) return null;

  return (
    <JsonLd
      data={generateBreadcrumbListSchema(
        [["/", "Home"], ...crumbs].map(([url, name]) => ({ url, name }))
      )}
    />
  );
}
