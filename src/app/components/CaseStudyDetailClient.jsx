"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { fetchCaseStudyById, fetchCaseStudies } from "@/services/api/caseStudies";

export default function CaseStudyDetailClient({ slug }) {
  const [item, setItem] = useState(null);
  const [otherCases, setOtherCases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // 1. Fetch all case studies to match slug with database ID
        const allCases = await fetchCaseStudies();
        if (allCases && allCases.length > 0) {
          const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();
          const found = allCases.find(
            (c) => c.slug.toLowerCase().trim() === decodedSlug
          );

          if (found) {
            // 2. Fetch specific details for this ID from backend (in the browser!)
            const detailed = await fetchCaseStudyById(found.id);
            setItem(detailed || found);

            // Fetch other case studies
            const other = allCases
              .filter((c) => c.id !== found.id)
              .slice(0, 3);
            setOtherCases(other);
          }
        }
      } catch (error) {
        console.error("Error loading case study details:", error);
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
          <p className="text-gray-500">Loading project details...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center bg-white p-8 rounded-2xl border border-gray-100 shadow-sm max-w-md">
          <i className="fa-solid fa-triangle-exclamation text-5xl text-amber-500 mb-4 block"></i>
          <h2 className="text-2xl font-bold text-dark mb-2">Case Study not found</h2>
          <p className="text-gray-500 mb-6">The project you are looking for might have been moved or archived.</p>
          <Link href="/" className="btn btn-primary1 py-2 px-6">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50/50 pb-24">
      {/* Tall Header Banner (provides spacing for negative margin) */}
      <section className="relative bg-no-repeat bg-cover pt-[180px] pb-44 overflow-hidden bg-[url('/assets/images/bg/inner-header.png')]">
        {/* Animated Background Elements */}
        <img
          src="/assets/images/elements/elements1.png"
          alt="elements"
          className="absolute animate-animation-vertical1 opacity-45"
        />
        <img
          src="/assets/images/elements/star2.png"
          alt="star"
          className="absolute end-0 top-1/2 -translate-y-1/2 animate-animation-rotate opacity-45"
        />

        <div className="container text-center relative z-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-indigo bg-indigo-50 px-3 py-1 rounded-full mb-4 inline-block">
            {item.category}
          </span>
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-bold mb-6 w-[80%] mx-auto text-dark leading-tight">
            {item.title}
          </h1>

          <ol className="flex items-center justify-center flex-wrap gap-2 text-sm">
            <li className="inline-flex items-center">
              <Link
                className="flex items-center text-gray-600 hover:text-primary-indigo focus:outline-none"
                href="/"
              >
                Home
              </Link>
              <i className="fa-solid fa-chevron-right text-[10px] ms-2 text-gray-400"></i>
            </li>
            <li className="inline-flex items-center">
              <span className="font-semibold text-gray-800">
                Case Study
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Main Container: Centered, overlapping the header */}
      <div className="max-w-4xl mx-auto px-4 relative z-20 -mt-32">

        {/* Top Cover Image in Minus (Negative Margin overlap) */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white group bg-white">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          />
        </div>

        {/* Centered Specifications Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 my-10">
          <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-center min-w-[140px] hover:shadow-md transition-shadow duration-300">
            <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Client</span>
            <span className="font-bold text-dark text-base">{item.client || "CRCONI Partner"}</span>
          </div>
          <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-center min-w-[140px] hover:shadow-md transition-shadow duration-300">
            <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Category</span>
            <span className="font-bold text-dark text-base">{item.category}</span>
          </div>
          <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 text-center min-w-[140px] hover:shadow-md transition-shadow duration-300">
            <span className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Year</span>
            <span className="font-bold text-dark text-base">{item.year}</span>
          </div>
        </div>

        {/* Centered Case Study Details Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm text-center">
          <h2 className="text-3xl font-extrabold text-dark mb-8">
            Project Details
          </h2>

          <div
            className="case-rich-text text-gray-600 text-lg leading-relaxed text-left max-w-3xl mx-auto space-y-6 
                       [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-10 [&_h1]:mb-4 [&_h1]:text-dark [&_h1]:text-center
                       [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:text-dark [&_h2]:text-center
                       [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-dark [&_h3]:text-center
                       [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-gray-600
                       [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2 [&_ul]:text-gray-600
                       [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2 [&_ol]:text-gray-600
                       [&_blockquote]:border-l-4 [&_blockquote]:border-primary-indigo [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:my-8 [&_blockquote]:text-gray-700 [&_blockquote]:bg-gray-50/50 [&_blockquote]:py-4 [&_blockquote]:rounded-r-xl [&_blockquote]:text-center
                       [&_img]:rounded-2xl [&_img]:my-8 [&_img]:shadow-md [&_img]:max-w-full [&_img]:mx-auto"
            dangerouslySetInnerHTML={{ __html: item.desc || "" }}
          />

          {/* Project Gallery inside card */}
          {item.gallery && item.gallery.length > 0 && (
            <div className="mt-12 pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-dark inline-flex items-center gap-2">
                <i className="fa-regular fa-images text-primary-indigo"></i>
                Project Gallery
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
                {item.gallery.map((imgUrl, idx) => (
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

        {/* Centered CTA Section */}
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 p-8 md:p-12 rounded-3xl text-white shadow-xl relative overflow-hidden group text-center my-12">
          <div className="absolute right-0 top-0 translate-x-1/3 -translate-y-1/3 size-40 bg-primary-indigo/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-500" />
          <h4 className="text-2xl md:text-3xl font-bold mb-3 relative z-10">Achieve Similar Success</h4>
          <p className="text-indigo-200 text-base mb-8 max-w-xl mx-auto leading-relaxed relative z-10">
            Let’s co-design, automate, and build robust systems custom engineered for your enterprise scale.
          </p>
          <div className="relative z-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-dark py-3 px-8 text-primary-indigo rounded-xl font-bold hover:bg-gray-100 hover:text-primary-indigo transition-all duration-300 shadow-md text-sm"
            >
              Schedule Consultation
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </Link>
          </div>
        </div>

        {/* Other Projects section */}
        {otherCases.length > 0 && (
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-dark mb-8">
              Explore More Case Studies
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {otherCases.map((other) => (
                <div
                  key={other.id}
                  className="bg-white rounded-2xl group overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
                >
                  <Link href={other.link} className="block relative overflow-hidden aspect-video bg-gray-100">
                    <img
                      src={other.image}
                      alt={other.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-xs font-semibold text-primary-indigo uppercase tracking-wider mb-2 block">
                      {other.category}
                    </span>
                    <h5 className="font-bold text-base text-dark group-hover:text-primary-indigo transition-colors duration-300 line-clamp-2 leading-snug mb-4">
                      {other.title}
                    </h5>
                    <Link
                      href={other.link}
                      className="font-bold text-xs text-primary-indigo hover:text-indigo-600 inline-flex items-center gap-1.5 mt-auto"
                    >
                      Read Case
                      <i className="fa-solid fa-arrow-right -rotate-45 text-[10px]"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
