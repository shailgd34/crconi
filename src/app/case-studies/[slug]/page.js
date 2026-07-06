// app/case-studies/[slug]/page.jsx

import { getAllCaseStudySlugs } from "@/services/api/caseStudies";
import CaseStudyDetailClient from "@/app/components/CaseStudyDetailClient";

export async function generateStaticParams() {
  try {
    const slugs = await getAllCaseStudySlugs();
    return slugs;
  } catch (error) {
    console.error("Error in case studies generateStaticParams:", error);
    return [];
  }
}

export default function CaseStudyDetail({ params }) {
  return <CaseStudyDetailClient slug={params.slug} />;
}
