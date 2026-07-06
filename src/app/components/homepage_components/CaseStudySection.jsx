"use client";


import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/services/api";

const stripHtml = (html) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
};

export default function CaseStudySection() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const [cases, setCases] = useState([]);

  useEffect(() => {
    const loadCaseStudies = async () => {
      const res = await api.caseStudies.fetchCaseStudies();

      setCases(res);
    };
    loadCaseStudies();
  }, []);



  return (
    <section className="sm:py-16 py-12">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 grid-cols-1 gap-10 items-center">
          {/* Left Section */}
          <div>
            <div className="section-title8 max-lg:text-left mb-6 ">
              <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                Case Studies
              </h5>
              <h2>Our Case Studies</h2>
            </div>

            <div
              className="mt-8 flex flex-wrap gap-4 relative"
              data-aos="fade-up"
              data-aos-duration="1200"
            >
              <Link href="/contact" className="group btn btn-primary1">
                Schedule a Consultation
                <span className="btn-primary1-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>


          <div className="lg:col-span-2 relative">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              autoplay={{ delay: 4000, disableOnInteraction: true }}
              pagination={{ clickable: true }}
              loop={true}
              spaceBetween={20}
              breakpoints={{
                768: { slidesPerView: 1 },
                1024: { slidesPerView: 2 },
              }}
              className="case-slider custom-swiper"
            >
              {cases.map((item, i) => (
                <SwiperSlide key={i}>
                  <div
                    className="relative bg-gray-50 rounded-lg overflow-visible"
                    data-aos="fade-right"
                    data-aos-duration="800"
                  >
                    <Link href={item.link} className="block relative w-full h-full pt-[110%] overflow-x-visible rounded-lg image-overlay-hover">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      {/* Gradient Overlay: top transparent, bottom black */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent rounded-lg z-10 pointer-events-none" />
                    </Link>
                    <div className="flex justify-between items-center md:gap-10 gap-4 p-5 absolute bottom-0 w-full z-20">
                      <div className="text-white">
                        {item.category && (
                          <span className="text-xs uppercase tracking-wider text-indigo-300 font-semibold mb-1 block">
                            {item.category}
                          </span>
                        )}
                        <h3 className="font-semibold text-xl mb-2">
                          <Link href={item.link}>{item.title}</Link>
                        </h3>
                        <p className="text-white font-thin line-clamp-2">{stripHtml(item.desc)}</p>
                      </div>
                      <div className="shrink-0">
                        <Link
                          href={item.link}
                          className="size-10 text-sm bg-primary-indigo text-white rounded-full flex items-center justify-center transition-all duration-400"
                        >
                          <i className="fa-solid fa-arrow-right -rotate-45 "></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
