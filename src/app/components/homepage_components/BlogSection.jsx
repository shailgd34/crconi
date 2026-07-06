import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/services/api";

// const blogs = [
//   {
//     id: 1,
//     title: "The Power of Social Media Marketing: How to Build Your Brand",
//     description:
//       "The Power of PPC Advertising: How to Maximize Your ROI with effective targeting.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img1.png",
//   },
//   {
//     id: 2,
//     title: "The Importance of SEO in Digital Marketing: A Comprehensive Guide",
//     description:
//       "Mastering keyword strategy and on-page SEO to increase visibility.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img2.png",
//   },
//   {
//     id: 3,
//     title: "The Power of Content Marketing: How to Drive Engagement",
//     description:
//       "Using storytelling and value-driven content to attract your audience.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img3.png",
//   },
//   {
//     id: 4,
//     title: "How Branding Can Boost Your Business in 2024",
//     description:
//       "Strong brand identity builds trust and sets you apart from competitors.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img4.png",
//   },
//   {
//     id: 5,
//     title: "Top Strategies for Email Marketing That Actually Convert",
//     description:
//       "Segmenting audiences and crafting personalized campaigns that work.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img5.png",
//   },
//   {
//     id: 6,
//     title: "Using Analytics to Improve Your Marketing Campaigns",
//     description: "Track, measure, and optimize with actionable data insights.",
//     date: "September 19, 2024",
//     author: "Sujon M.",
//     image: "/assets/images/all-images/blog-img5.png",
//   },
// ];

export default function BlogGridSection({ limit }) {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const loadBlogs = async () => {
      const res = await api.blogs.fetchBlogs();
      console.log("Blogs:", res); // 👈 check this in dev tools
      setBlogs(res);
    };
    loadBlogs();
  }, []);

  const displayedBlogs = limit ? blogs.slice(0, limit) : blogs;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="section-title8 text-center mb-14-">
        <h5>Our Blog</h5>
        <h2 className="mb-10">
          Insights & News
          
        </h2>
      </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedBlogs.map((blog) => (
             <div
              key={blog.id}
              className="bg-white rounded-lg group overflow-hidden transition-all duration-300 aos-init aos-animate"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Link href={`/blog/${blog.slug}`} className="block relative overflow-hidden before:absolute before:-top-96 before:w-full before:h-full before:z-[2] before:bg-primary-indigo/50 group-hover:before:top-0 before:transition-all before:duration-[400ms]">
                <div className="group-hover:scale-110 transition-all duration-[400ms]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    width={300}
                    height={200}
                    className="w-full h-full group-hover:-rotate-3 transition-all duration-[400ms] z-[1] object-cover max-h-[250px]"
                  />
                </div>
              </Link>
              <div className="p-5">
                <div className="text-sm text-gray-500 mb-2 flex gap-10">
                  <div className="flex gap-2">
                    {/* Author Icon */}
                    <div className="group/inner">
                      <i className="fa-solid fa-user text-[#090B0E] transition-all duration-[400ms] group-hover/inner:text-primary-indigo"></i>
                    </div>
                    {blog.author}
                  </div>

                  <div className="flex gap-2">
                    {/* Calendar Icon */}
                    <div className="group">
                      <i className="fa-solid fa-calendar text-[#090B0E] transition-all duration-[400ms] group-hover:text-primary-indigo"></i>
                    </div>

                    {blog.date}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 hover:text-primary-indigo transition-all duration-[400ms]">
                  {blog.title}
                </h3>
                <p className="mb-4 line-clamp-2">{blog.description}</p>
                <span className="font-bold hover:text-primary-indigo transition-all duration-[400ms]">
                  <Link href={`/blog/${blog.slug}`}>
                    Read More{" "}
                    <i className="fa-solid fa-arrow-right -rotate-45 ml-1"></i>
                  </Link>
                </span>
              </div>
            </div> 
          ))}
        </div>
      </div>
    </section>
  );
}
