// app/blogs/[slug]/page.jsx

import { getAllBlogSlugs } from "@/services/api/blogs";
import BlogDetailClient from "@/app/components/BlogDetailClient";

export async function generateStaticParams() {
  try {
    const slugs = await getAllBlogSlugs(); // [{ slug: "seo-tips" }, ...]
    return slugs;
  } catch (error) {
    console.error("Error in blog generateStaticParams:", error);
    return [];
  }
}

export default async function BlogDetail({ params }) {
  const resolvedParams = await params;
  return <BlogDetailClient slug={resolvedParams.slug} />;
}
