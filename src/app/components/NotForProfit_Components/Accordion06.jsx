"use client";

import React, { useState, useEffect } from "react";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackFaqData = [
  {
    question: "Donor interest and retention",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },
  {
    question: "Funding and Grants sustainability",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },
  {
    question: "Financial management",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },
  {
    question: "Technology challenges",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },
  {
    question: "Regulatory and Compliance",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },
  {
    question: "Effective partnerships",
    answer:
      "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
  },

];

export default function AccordionSection() {
  const [faqData, setFaqData] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFaqs = async () => {
      try {
        const res = await fetchFaqs();
        if (res && res.success && Array.isArray(res.data)) {
          const filtered = res.data.filter(
            (item) => item.page === "Not For Profits"
          );
          if (filtered.length > 0) {
            setFaqData(filtered);
            setLoading(false);
            return;
          }
        }
        setFaqData(fallbackFaqData);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
        setFaqData(fallbackFaqData);
      } finally {
        setLoading(false);
      }
    };
    getFaqs();
  }, []);

  const toggle = (id) => {
    setActiveId((prevId) => (prevId === id ? null : id));
  };

  const half = Math.ceil(faqData.length / 2);
  const leftColumn = faqData.slice(0, half);
  const rightColumn = faqData.slice(half);

  return (
    <>
      <section className="wrapper !bg-[#ffffff] angled upper-end relative border-0 before:top-[-4rem] before:content-[''] before:block before:absolute before:z-0 before:border-l-transparent before:border-r-[100vw] before:border-t-[4rem] before:border-y-transparent before:border-[#fefefe] before:border-0 before:border-solid before:right-0 after:content-[''] after:block after:absolute after:z-0 after:border-y-transparent after:border-[#fefefe] after:border-0 after:border-solid after:right-0"></section>
      <section
        className="wrapper image-wrapper bg-full bg-image bg-overlay bg-overlay-light-600 [background-size:cover] bg-[center_center] bg-no-repeat bg-scroll relative z-0 before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(255,255,255,.6)] pt-28 lg:pt-40 pb-10 lg:pb-20 mt-0"
        style={{ backgroundImage: "url(/assets/images/bg/bg23.webp)" }}
      >
        <div className="container pb-0 relative z-10">
          <div className="flex flex-wrap items-center flex-row-reverse">
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
              <figure className="m-0 p-0 rounded-lg xl:pl-10 image-overlay-hover relative overflow-hidden">
                <img
                  src="/assets/images/all-images/Pic 6.webp"
                  alt=""
                  className="w-full h-auto object-cover rounded-lg"
                  width={600}
                  height={450}
                />
              </figure>
            </div>

            {/* Accordion Column */}
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title8">
              <h5 className="lg:ms-10 ms-0 text-primary-indigo">What it means for you</h5>
              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                Address your key challenges – Accelerate the trajectory between purpose and impact
              </h3>
              <p className="mb-6 text-[18px] font-normal text-gray-950">
                Non-profits today walk an increasingly hectic path with operational costs and
                complexity shadowing their purpose, mission and impact. Crconi Digital adds value
                in the areas below
              </p>

              <div className="flex flex-wrap -mx-4 w-full justify-center">
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-16 h-16 rounded-full border-2 border-t-[#605dba] border-r-[#3f3c96] border-b-transparent border-l-transparent animate-spin"></div>
                      <div className="w-10 h-10 bg-white rounded-full p-1.5 flex items-center justify-center shadow-lg">
                        <img src="/crconidigital.png" alt="Loading logo" className="w-6 h-6 object-contain" />
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest font-semibold animate-pulse">
                      Loading...
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Left Column */}
                    <div className="w-full md:w-1/2 px-4">
                      {leftColumn.map((item, index) => {
                        const uniqueId = item.id || `left-${index}`;
                        return (
                          <div
                            key={uniqueId}
                            className="mb-5 shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] rounded-md overflow-hidden bg-white"
                          >
                            <button
                              onClick={() => toggle(uniqueId)}
                              className="w-full text-left text-[#343f52] text-lg font-medium px-4 py-4 hover:text-[#605dba] focus:outline-none transition-all flex items-center gap-2"
                            >
                              <i
                                className={`fa-solid fa-chevron-down transition-transform duration-300 text-sm ${activeId === uniqueId ? "rotate-180" : ""
                                  }`}
                              ></i>
                              {item.question}
                            </button>
                            <div
                              className={`px-6 overflow-hidden transition-all duration-300 ${activeId === uniqueId ? "max-h-96 py-4" : "max-h-0 py-0"
                                }`}
                            >
                              <p
                                className="text-gray-900 text-lg"
                                dangerouslySetInnerHTML={{ __html: item.answer }}
                              ></p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Column */}
                    <div className="w-full md:w-1/2 px-4">
                      {rightColumn.map((item, index) => {
                        const uniqueId = item.id || `right-${index}`;
                        return (
                          <div
                            key={uniqueId}
                            className="mb-5 shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] rounded-md overflow-hidden bg-white"
                          >
                            <button
                              onClick={() => toggle(uniqueId)}
                              className="w-full text-left text-[#343f52] text-lg font-medium px-4 py-4 hover:text-[#605dba] focus:outline-none transition-all flex items-center gap-2"
                            >
                              <i
                                className={`fa-solid fa-chevron-down transition-transform duration-300 text-sm ${activeId === uniqueId ? "rotate-180" : ""
                                  }`}
                              ></i>
                              {item.question}
                            </button>
                            <div
                              className={`px-6 overflow-hidden transition-all duration-300 ${activeId === uniqueId ? "max-h-96 py-4" : "max-h-0 py-0"
                                }`}
                            >
                              <p
                                className="text-gray-900 text-lg"
                                dangerouslySetInnerHTML={{ __html: item.answer }}
                              ></p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}
