import Link from "./AppLink";
import { COMPANY } from "../lib/company";

// Answers must stay in line with the feature lists in products-data.js
const PRODUCT_INFO = {
  "hrms-software": {
    name: "HRMS and payroll software",
    faqs: [
      ["What does the HRMS software cover?", "Employee records, payroll processing and tax compliance, attendance and leave, performance, recruitment and onboarding, and reports."],
      ["Can employees check their own details?", "Yes. It includes an employee self-service portal and a mobile app for employees."],
    ],
  },
  "crm-software": { name: "CRM software" },
  "retail-billing-software": {
    name: "retail billing software",
    faqs: [
      ["Does it work for more than one branch?", "Yes. It manages multiple branches and warehouses with central inventory control and inter-branch transfers."],
      ["Can I control what each staff member sees?", "Yes. It has role-based access control."],
    ],
  },
  "bill-soft": { name: "billing and inventory software" },
  "support-software": {
    name: "support ticket and project software",
    faqs: [
      ["What can my team manage with it?", "Projects, team tasks and customer support tickets in one workspace, with SLA tracking and reports."],
      ["Can customers see their own tickets?", "It includes a customer portal for self-service."],
    ],
  },
  "lms-software": {
    name: "college LMS software",
    faqs: [
      ["What can a college manage with it?", "Courses and batches, assignments and grading, attendance, announcements and a student Q&A forum."],
      ["How do students submit files?", "Through Google Drive file integration, and teachers can export the gradebook as CSV."],
    ],
  },
  "petro-care": {
    name: "petrol pump management software",
    audience: "Fuel stations",
    faqs: [
      ["What can a fuel station manage with it?", "Fuel inventory, tank levels, pumps, sales, shifts and automated reports."],
      ["Does it handle more than one pump?", "Yes. It includes multi-pump management and shift management."],
    ],
  },
  "document-management-system": {
    name: "document management software",
    audience: "Offices and organisations",
    faqs: [
      ["Can we search inside scanned documents?", "It includes OCR with auto-categorisation, plus advanced search and indexing."],
      ["Can we see who changed a document?", "Yes. It keeps version history and an audit trail, with access permissions."],
    ],
  },
  "lodge-booking-software": {
    name: "lodge and hotel booking software",
    audience: "Hotels, lodges and guest houses",
    faqs: [
      ["What does the lodge software manage?", "Online bookings, rooms, check-in and check-out, billing and housekeeping."],
      ["Can we see all reservations in one place?", "Yes. It has a reservation calendar and channel manager integration."],
    ],
  },
  "mobile-service-center": {
    name: "mobile service center software",
    audience: "Mobile repair shops and service centers",
    faqs: [
      ["Can we track each repair job?", "Yes. Each repair has a job card, with repair tracking and warranty management."],
      ["Does it manage spare parts?", "Yes. It includes spare parts inventory, billing and technician management."],
    ],
  },
  "marine-service-software": {
    name: "marine service software",
    audience: "Marine service companies and vessel operators",
    faqs: [
      ["What marine work does it cover?", "Vessel maintenance, crew, port operations, voyage planning, spare parts and documentation."],
      ["Does it help with inspections?", "Yes. It includes compliance management and safety and inspection reports."],
    ],
  },
  "dispatcher-panel": {
    name: "delivery dispatch software",
    audience: "Delivery and field service teams",
    faqs: [
      ["Can we see where drivers are?", "Yes. It has real-time driver tracking, route optimisation and a mobile driver app."],
      ["How is a delivery confirmed?", "Drivers can capture proof of delivery, and customers receive notifications."],
    ],
  },
  "dealer-management-and-dealer-article-software": {
    name: "dealer management software",
    audience: "Manufacturers and distributors",
    faqs: [
      ["Can dealers place orders themselves?", "Dealers get their own portal with the product catalogue and order management."],
      ["Does it track commission and credit?", "Yes. It includes commission calculation and credit limit management."],
    ],
  },
  "expense-tracker": {
    name: "business expense tracking software",
    audience: "Businesses",
    faqs: [
      ["Can staff upload receipts?", "Yes. It supports receipt scanning with OCR and has a mobile expense app."],
      ["Can managers approve expenses?", "Yes. It includes approval workflows, budgets and reimbursement processing."],
    ],
  },
  "website-analytics": {
    name: "website analytics software",
    audience: "Businesses, agencies and online stores",
    faqs: [
      ["Where does the data come from?", "It connects to your Google Analytics 4 property through secure Google sign-in."],
      ["What can I see?", "Live visitors, page views, top pages, traffic sources, countries and devices."],
    ],
  },
  "godown-management-software": {
    name: "godown and inventory management software",
    audience: "Warehouses, godowns and rental businesses",
    faqs: [
      ["Does it support barcodes?", "Yes. It generates QR codes and barcodes and tracks stock in real time."],
      ["Can it manage rentals and events?", "Yes. It covers event and rental management along with payment tracking."],
    ],
  },
  "lawyer-legal-association-software": {
    name: "bar and legal association software",
    audience: "Bar associations and legal associations",
    faqs: [
      ["Can members renew through the system?", "Yes. It includes a fast renewal option, subscription plans and a member app for Android and iOS."],
      ["Can it print member ID cards?", "Yes. It supports photo capture and direct printing in ID card format."],
    ],
  },
  "posh-compliance-software": {
    name: "POSH compliance software",
    audience: "Employers",
    faqs: [
      ["Does it help with the annual report?", "Yes. It covers Section 22 annual reports and a Section 19 employer duty checklist."],
      ["Do we need an HRMS to use it?", "No. It works on its own or together with an HRMS."],
    ],
  },
  "woocommerce-development": {
    name: "WooCommerce development",
    audience: "Shops and brands",
    faqs: [
      ["Can you add payment gateways to the store?", "Yes. Payment gateway integration is part of our WooCommerce work."],
      ["Do you build custom themes and plugins?", "Yes. We develop custom themes and build or customise plugins."],
    ],
  },
  "mobile-app-development": {
    name: "mobile app development",
    audience: "Businesses",
    faqs: [
      ["Do you build for both Android and iOS?", "Yes. We use React Native and Expo to build both from one codebase."],
      ["Do you help with publishing the app?", "Yes. We handle app store deployment, plus maintenance and support."],
    ],
  },
  "whatsapp-crm-software": {
    name: "WhatsApp CRM software",
    audience: "Sales and support teams",
    faqs: [
      ["Can several people reply from one inbox?", "Yes. Your team works from a shared inbox with contact tags and segments."],
      ["Where is it hosted?", "It is self-hosted, so it runs on your own server."],
    ],
  },
};

export default function LocalSupportSection({ slug }) {
  const info = PRODUCT_INFO[slug];
  if (!info) return null;

  return (
    <section className="bg-slate-50 py-14 sm:py-20 text-slate-800">
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Looking for {info.name} in Mangalore?
        </h2>
        <p className="mt-4 leading-relaxed text-slate-600">
          Isarva Infotech is a software company with offices in Mangalore and Bangalore, building
          software since {COMPANY.foundedYear}. {info.audience || "Businesses and institutions"} in
          Mangalore, Udupi and across Karnataka can ask us for a demo and discuss their requirements with our team.
        </p>

        {info.faqs && (
          <div className="mt-10">
            <h3 className="text-xl font-semibold text-slate-900">Common questions</h3>
            <dl className="mt-4 space-y-5">
              {info.faqs.map(([question, answer]) => (
                <div key={question}>
                  <dt className="font-semibold text-slate-800">{question}</dt>
                  <dd className="mt-1 text-slate-600">{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <Link
          href="/contact"
          className="mt-10 inline-block rounded-xl bg-emerald-600 px-7 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Book a demo
        </Link>
      </div>
    </section>
  );
}
