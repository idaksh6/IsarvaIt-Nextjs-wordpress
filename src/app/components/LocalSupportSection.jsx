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
          software since {COMPANY.foundedYear}. Businesses and institutions in Mangalore, Udupi and
          across Karnataka can ask us for a demo and discuss their requirements with our team.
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
