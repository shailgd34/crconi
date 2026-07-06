"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/services/api";
import AOS from "aos";
import "aos/dist/aos.css";

export default function InsightsPage() {
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    AOS.init({ once: true });
    
    const loadBlogs = async () => {
      const res = await api.blogs.fetchBlogs();
      setBlogs(res);
    };
    loadBlogs();
  }, []);

  // Dynamically extract all unique tags from the blog list
  const getUniqueTags = () => {
    const tagsSet = new Set();
    blogs.forEach((blog) => {
      if (Array.isArray(blog.tags)) {
        blog.tags.forEach((tag) => {
          if (tag) tagsSet.add(tag.trim());
        });
      } else if (typeof blog.tags === "string" && blog.tags) {
        blog.tags.split(",").forEach((tag) => {
          if (tag) tagsSet.add(tag.trim());
        });
      }
    });
    return ["All", ...Array.from(tagsSet)];
  };

  const tags = getUniqueTags();

  // Filtered blogs based on search query and selected tag
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesTag = false;
    if (selectedTag === "All") {
      matchesTag = true;
    } else {
      if (Array.isArray(blog.tags)) {
        matchesTag = blog.tags.some((t) => t.trim() === selectedTag);
      } else if (typeof blog.tags === "string") {
        matchesTag = blog.tags.split(",").map(t => t.trim()).includes(selectedTag);
      }
    }

    return matchesSearch && matchesTag;
  });

  return (
    <main className="min-h-screen bg-gray-50/50 pb-20">
      {/* Dynamic Header Banner */}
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
          <h1 className="lg:text-6xl md:text-5xl text-4xl font-semibold mb-6 w-[70%] mx-auto text-dark">
            Insights & News
          </h1>
          <ol className="flex items-center justify-center flex-wrap gap-2">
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
              <span className="inline-flex items-center font-semibold text-gray-800">
                Insights
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Main Filter and Grid Content */}
      <div className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Filtering Sidebar */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
            <h3 className="text-xl font-bold mb-6 text-dark border-b pb-3 border-gray-100 flex items-center justify-between">
              Filter Insights
              <i className="fa-solid fa-sliders text-sm text-primary-indigo"></i>
            </h3>

            {/* Search Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Search Articles
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-indigo focus:ring-1 focus:ring-primary-indigo transition-all duration-300 text-dark"
                />
                <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
              </div>
            </div>

            {/* Tags/Categories */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Tags & Topics
              </label>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                      selectedTag === tag
                        ? "bg-primary-indigo text-white shadow-md scale-[1.02]"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-dark border border-gray-100"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Content */}
          <div className="lg:col-span-8">
            {filteredBlogs.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm text-center">
                <i className="fa-regular fa-folder-open text-5xl text-gray-300 mb-4 block animate-bounce"></i>
                <h4 className="text-lg font-bold text-gray-700 mb-2">
                  No articles found
                </h4>
                <p className="text-gray-500">
                  Try adjusting your search criteria or tag filters.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedTag("All");
                  }}
                  className="mt-6 px-6 py-2.5 bg-primary-indigo text-white rounded-xl font-medium shadow-md hover:bg-indigo-600 transition-all duration-300"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-white rounded-2xl group overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
                    data-aos="fade-up"
                  >
                    {/* Cover Image */}
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="block relative overflow-hidden aspect-video bg-gray-100"
                    >
                      <div className="absolute inset-0 bg-primary-indigo/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>

                    {/* Metadata & Description */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                        <span className="flex items-center gap-1.5">
                          <i className="fa-solid fa-user text-primary-indigo/80"></i>
                          {blog.author}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <i className="fa-solid fa-calendar text-primary-indigo/80"></i>
                          {blog.date}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-primary-indigo transition-colors duration-300 line-clamp-2 leading-snug">
                        <Link href={`/blog/${blog.slug}`}>
                          {blog.title}
                        </Link>
                      </h3>

                      <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                        {blog.description}
                      </p>

                      {/* Read More Link */}
                      <div className="pt-4 border-t border-gray-50 mt-auto flex items-center justify-between">
                        <Link
                          href={`/blog/${blog.slug}`}
                          className="font-bold text-sm text-primary-indigo hover:text-indigo-600 inline-flex items-center gap-1.5 transition-colors duration-300"
                        >
                          Read Article
                          <i className="fa-solid fa-arrow-right -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
                        </Link>
                        {blog.readTime && (
                          <span className="text-xs text-gray-400 font-medium">
                            <i className="fa-regular fa-clock mr-1 text-gray-400"></i>
                            {blog.readTime} min read
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
