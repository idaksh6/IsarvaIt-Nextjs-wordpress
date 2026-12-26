import { generateMetadata as generateSEOMetadata } from "../lib/utils/seo";
import ReferralProgramClient from "./ReferralProgramClient";

export const metadata = generateSEOMetadata({
  title: "Business Referral Program",
  description:
    "Refer a business to Isarva Infotech and earn a reward for qualified referrals. We handle demos, follow-up and delivery. See how it works.",
  keywords: [
    "referral program",
    "business referral",
    "HRMS referral",
    "CRM referral",
    "website development referral",
    "digital marketing referral",
    "iSarva referral rewards",
  ],
  url: "/referral-program",
  image: "https://www.isarvait.com/isarva-og.jpg",
});

export default function ReferralProgramPage() {
  return <ReferralProgramClient />;
}
