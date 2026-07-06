"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { fetchBlogById, fetchBlogs } from "@/services/api/blogs";

export default function BlogDetailClient({ slug }) {
  const [blog, setBlog] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Fetch all blogs to match slug with database ID
        const allBlogs = await fetchBlogs();
        if (allBlogs && allBlogs.length > 0) {
          const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();
          const found = allBlogs.find(
            (b) => b.slug.toLowerCase().trim() === decodedSlug
          );

          if (found) {
            // 2. Fetch specific details for this ID from backend (in the browser!)
            const detailed = await fetchBlogById(found.id);
            setBlog(detailed || found);

            // Fetch recent blogs
            const recent = allBlogs
              .filter((b) => b.id !== found.id)
              .slice(0, 4);
            setRecentBlogs(recent);
          }
        }
      } catch (error) {
        console.error("Error loading blog details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      loadData();
    }
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-indigo mx-auto mb-4"></div>
          <p className="text-gray-500">Loading blog details...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-2xl border border-gray-100 shadow-sm max-w-md">
          <i className="fa-solid fa-triangle-exclamation text-5xl text-amber-500 mb-4 block"></i>
          <h2 className="text-2xl font-bold text-dark mb-2">Blog not found</h2>
          <p className="text-gray-500 mb-6">The article you are looking for might have been moved or deleted.</p>
          <Link href="/insights" className="btn btn-primary1 py-2 px-6">
            Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/50 pb-20">
      {/* Header Banner */}
      <section className="relative bg-no-repeat bg-cover pt-[160px] pb-28 overflow-hidden bg-[url('/assets/images/bg/inner-header.png')]">
        {/* Animated Background Elements */}
        <img
          src="/assets/images/elements/elements1.png"
          alt="elements"
          className="absolute animate-animation-vertical1 opacity-40"
        />
        <img
          src="/assets/images/elements/star2.png"
          alt="star"
          className="absolute end-0 top-1/2 -translate-y-1/2 animate-animation-rotate opacity-40"
        />

        <div className="container text-center relative z-10">
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-semibold mb-6 w-[80%] mx-auto text-dark leading-tight">
            {blog.title}
          </h1>

          <ol className="flex items-center justify-center flex-wrap gap-2 text-sm">
            <li className="inline-flex items-center">
              <Link
                className="flex items-center text-gray-600 hover:text-primary-indigo focus:outline-none focus:text-primary-indigo"
                href="/"
              >
                Home
              </Link>
              <i className="fa-solid fa-chevron-right text-[10px] ms-2 text-gray-400"></i>
            </li>
            <li className="inline-flex items-center">
              <Link
                className="flex items-center text-gray-600 hover:text-primary-indigo focus:outline-none focus:text-primary-indigo"
                href="/insights"
              >
                Insights
              </Link>
              <i className="fa-solid fa-chevron-right text-[10px] ms-2 text-gray-400"></i>
            </li>
            <li className="inline-flex items-center">
              <span className="font-semibold text-gray-800 truncate max-w-[200px] sm:max-w-xs md:max-w-md">
                {blog.title}
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Article content */}
            <div className="lg:col-span-8">
              <div className="bg-white shadow-sm rounded-2xl p-6 md:p-8 border border-gray-100">
                {/* Featured Cover Image */}
                <div className="relative overflow-hidden rounded-2xl mb-8 shadow-sm aspect-video bg-gray-100">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Metadata */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-primary-indigo/10 flex items-center justify-center text-primary-indigo">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Author</span>
                      <span className="font-bold text-dark">{blog.author}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="size-8 rounded-full bg-primary-indigo/10 flex items-center justify-center text-primary-indigo">
                      <i className="fa-solid fa-calendar"></i>
                    </div>
                    <div>
                      <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Published</span>
                      <span className="font-bold text-dark">{blog.date}</span>
                    </div>
                  </div>

                  {blog.readTime && (
                    <div className="flex items-center gap-2">
                      <div className="size-8 rounded-full bg-primary-indigo/10 flex items-center justify-center text-primary-indigo">
                        <i className="fa-regular fa-clock"></i>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Read Time</span>
                        <span className="font-bold text-dark">{blog.readTime} min read</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Rich Article Body Container */}
                <div
                  className="blog-rich-text text-gray-700 text-lg leading-relaxed space-y-6 
                             [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-10 [&_h1]:mb-4 [&_h1]:text-dark [&_h1]:border-b [&_h1]:pb-2 [&_h1]:border-gray-50
                             [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:text-dark
                             [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-dark
                             [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-gray-600
                             [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2 [&_ul]:text-gray-600
                             [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2 [&_ol]:text-gray-600
                             [&_li]:text-gray-600
                             [&_blockquote]:border-l-4 [&_blockquote]:border-primary-indigo [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-gray-700 [&_blockquote]:bg-gray-50/50 [&_blockquote]:py-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-xl
                             [&_img]:rounded-2xl [&_img]:my-8 [&_img]:shadow-md [&_img]:max-w-full [&_img]:mx-auto [&_img]:border [&_img]:border-gray-100
                             [&_table]:w-full [&_table]:border-collapse [&_table]:my-8 [&_table]:border [&_table]:border-gray-100 [&_table]:rounded-xl [&_table]:overflow-hidden
                             [&_th]:bg-gray-50 [&_th]:border [&_th]:border-gray-100 [&_th]:p-3 [&_th]:font-semibold [&_th]:text-left [&_th]:text-dark
                             [&_td]:border [&_td]:border-gray-100 [&_td]:p-3 [&_td]:text-gray-600
                             [&_tr]:border-b [&_tr]:border-gray-50"
                  dangerouslySetInnerHTML={{ __html: blog.content || "" }}
                />

                {/* Embedded Gallery Block */}
                {blog.gallery && blog.gallery.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-gray-100">
                    <h3 className="text-2xl font-bold mb-6 text-dark flex items-center gap-2">
                      <i className="fa-regular fa-images text-primary-indigo"></i>
                      Image Gallery
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {blog.gallery.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="relative aspect-video rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 group transition-all duration-300"
                        >
                          <img
                            src={imgUrl}
                            alt={`Gallery image ${idx + 1}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Sidebar */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Profile/About Author box */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                <div className="size-20 bg-primary-indigo/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary-indigo/20">
                  <img
                    src="/assets/images/logo/crconidigital.png"
                    alt="CRCONI Digital Logo"
                    className="w-14 h-auto"
                  />
                </div>
                <h4 className="text-lg font-bold text-dark mb-1">CRCONI Digital</h4>
                <p className="text-gray-500 text-xs mb-4">Enterprise Consulting & Digital Transformation Specialists</p>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  We empower organizations by engineering robust systems, modernizing workflows, and integrating bespoke data & AI solutions.
                </p>
                <Link
                  href="/contact"
                  className="btn btn-primary1 w-full text-center py-2.5 rounded-xl font-medium shadow-sm"
                >
                  Connect with us
                </Link>
              </div>

              {/* Social Share Box */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="text-lg font-bold text-dark mb-4 border-b pb-2 border-gray-100">
                  Share Article
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=https://crconidigital.com/blog/${blog.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2 border rounded-xl hover:bg-gray-50 text-gray-700 transition-colors duration-300 font-semibold text-sm"
                  >
                    <i className="fa-brands fa-linkedin text-blue-600 text-lg"></i>
                    LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=https://crconidigital.com/blog/${blog.slug}&text=${encodeURIComponent(blog.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2 border rounded-xl hover:bg-gray-50 text-gray-700 transition-colors duration-300 font-semibold text-sm"
                  >
                    <i className="fa-brands fa-twitter text-sky-500 text-lg"></i>
                    X
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=https://crconidigital.com/blog/${blog.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-2 border rounded-xl hover:bg-gray-50 text-gray-700 transition-colors duration-300 font-semibold text-sm"
                  >
                    <i className="fa-brands fa-facebook text-blue-800 text-lg"></i>
                    Facebook
                  </a>
                </div>
              </div>

              {/* Recent Insights list */}
              {recentBlogs.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="text-lg font-bold text-dark mb-5 border-b pb-2 border-gray-100">
                    Recent Insights
                  </h4>
                  <div className="space-y-4">
                    {recentBlogs.map((recent) => (
                      <Link
                        key={recent.id}
                        href={`/blog/${recent.slug}`}
                        className="group flex gap-4 items-start"
                      >
                        <div className="size-16 rounded-lg overflow-hidden shrink-0 bg-gray-50 border border-gray-100">
                          <img
                            src={recent.image}
                            alt={recent.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div>
                          <h5 className="font-bold text-sm text-dark group-hover:text-primary-indigo transition-colors duration-300 line-clamp-2 leading-snug">
                            {recent.title}
                          </h5>
                          <span className="text-xs text-gray-400 block mt-1">
                            {recent.date}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Promo Banner CTA */}
              <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 p-6 rounded-2xl text-white shadow-md relative overflow-hidden group">
                <div className="absolute right-0 top-0 translate-x-1/3 -translate-y-1/3 size-32 bg-primary-indigo/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-500" />
                <h4 className="text-xl font-bold mb-2 relative z-10">Transforming Operations?</h4>
                <p className="text-indigo-200 text-sm mb-6 leading-relaxed relative z-10">
                  Let’s co-design smarter digital solutions, automated risk structures, and modern systems designed to scale.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white text-dark py-2.5 px-5 rounded-xl text-primary-indigo font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-sm relative z-10 text-sm"
                >
                  Schedule Consultation
                  <i className="fa-solid fa-arrow-right text-xs text-primary-indigo"></i>
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
