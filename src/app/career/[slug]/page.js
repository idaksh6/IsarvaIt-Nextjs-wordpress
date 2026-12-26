import { notFound } from "next/navigation";
import { getAllJobSlugs, getJobBySlug } from "../../lib/data/jobsData";
import { generateBreadcrumbListSchema, generateJobPostingSchema } from "../../lib/utils/seo";
import JsonLd from "../../components/JsonLd";
import JobDetailClient from "./JobDetailClient";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return getAllJobSlugs().map((slug) => ({ slug }));
}

export default async function JobDetailPage({ params }) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const jobPostingSchema = generateJobPostingSchema(job);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingSchema).replace(/</g, "\\u003c"),
        }}
      />
      <JsonLd
        data={generateBreadcrumbListSchema([
          { name: "Home", url: "/" },
          { name: "Careers", url: "/careers" },
          { name: job.title, url: `/career/${slug}` },
        ])}
      />
      <JobDetailClient job={job} slug={slug} />
    </>
  );
}
