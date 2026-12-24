import { generateMetadata as generateSEOMetadata } from "../../../lib/utils/seo";
import HrmsPricingClient from "./HrmsPricingClient";

const _hrmsPricingMeta = generateSEOMetadata({
  title: "HRMS Software Pricing & Plans",
  description:
    "Compare Isarva HRMS Professional and Enterprise plans with payroll, attendance, leave and biometric integration. Start a 14-day free trial.",
  keywords: [
    "HRMS pricing",
    "HRMS software pricing India",
    "payroll software pricing",
    "HR software cost",
    "employee management software pricing",
    "attendance management system price",
    "HRMS free trial",
    "payroll HRMS plans",
    "Isarva HRMS",
  ],
  url: "/product/hrms-software/hrms-pricing",
  image: "https://www.isarvait.com/products/hrms/hrms-banner-main.png",
});

export const metadata = {
  ..._hrmsPricingMeta,
  title: { absolute: "HRMS Software Pricing & Plans | Isarva" },
  openGraph: {
    ..._hrmsPricingMeta.openGraph,
    title: "HRMS Software Pricing & Plans | Isarva",
  },
  twitter: {
    ..._hrmsPricingMeta.twitter,
    title: "HRMS Software Pricing & Plans | Isarva",
  },
};

export const dynamic = "force-static";

export default function HrmsPricingPage() {
  return <HrmsPricingClient />;
}
