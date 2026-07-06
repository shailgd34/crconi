"use client";

import React, { useState, useEffect } from "react";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackFaqData = [
  {
    question: "What technology and data services do you offer?",
    answer: ` We provide services such as<br />
  1. Digital re-platforming, enterprise architecture strategy and delivery<br />
  2. Digital resilience and trust through robust cybersecurity solutions<br />
  3. Utilising Cloud capabilities such as SaaS, STaaS, TaaS and PaaS<br />
  4. Data analytics, including predictive analytics through ML solutions<br />
  5. Technology cost and vendor relationship management`,
  },
  {
    question: "Do you partner with vendors?",
    answer:
      "Yes, we partner with leading vendors, where appropriate, in offering a best in class solution, that optimises current technologies and achieves your stated goals. We also provide advisory services around existing or proposed support and maintenance agreements, which may not serve your long term goals. Benefits need to flow to you, not your technology vendors.",
  },
  {
    question: "Do you implement solutions?",
    answer: `Yes, we have deep expertise in end-to-end delivery including<br />
  1. Strategy advisory to technology and operations delivery<br />
  2. Defining and implementing your data and insights blueprint<br />
  3. Solution sourcing and partnerships that work to achieve your goals<br />
  4. Reduce technical debt through costing and re-platforming legacy technology<br />
  5. Alignment of solution delivery to your operating model`,
  },
  {
    question: "What is your approach towards digital platforms?",
    answer:
      "Your technology and data platforms serve a singular purpose - To maximise returns at the lowest cost, while ensuring security, longevity, scalability and usability. Our approach to digital solutions focus on these fundamentals. We work with you to understand your journey and your aspirations. We package technology in pursuit of realising these goals through contemporary digital platforms.",
  },
  {
    question: "Do you include Gen AI in your services?",
    answer: `Yes, and this should be a non-negotiable in contemporary organisations. Put simply, the power of Gen AI to significantly
    reduce your overheads on low value tasks, while augmenting and informing your high value tasks cannot be overstated. When using
    Gen AI, we think org wide scale and connectivity, not small bursts of micro productivity.<br />Our approach focuses on immediate tangible gains.`
  },
  {
    question: "We have an execution partner. How can you help?",
    answer:
      "We have provided our expertise to numerous clients where we provided the initial Strategy, Planning and Advisory components of a transformation while the delivery partner was responsible for execution. We provided efficiency and operational improvement guidelines that were realised during the phase. Our ongoing involvement was also around ensuring alignment to the original strategy and plan, thus holding both us and the delivery partner accountable for realising stated benefits.",
  },
];

export default function FaqSection() {
  const [faqData, setFaqData] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFaqs = async () => {
      try {
        const res = await fetchFaqs();
        if (res && res.success && Array.isArray(res.data)) {
          const filtered = res.data.filter(
            (item) => item.page === "Technology, Data and Insights"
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
      <section
        className="wrapper image-wrapper bg-full bg-image bg-overlay bg-overlay-light-600 [background-size:cover] bg-[center_center] bg-no-repeat bg-scroll relative z-0 before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(255,255,255,.6)] pt-12 lg:pt-20 pb-10 lg:pb-20 mt-0"
        style={{ backgroundImage: "url(/assets/images/bg/bg23.webp)" }}
      >
        <div className="container pb-0 relative z-10">
          <img
            src="/assets/images/all-images/doodle8.svg"
            className="h-20 absolute hidden lg:block"
            data-delay="1800"
            style={{ top: "0%", left: "-2%" }}
            alt=""
          />

          <div className="flex flex-wrap items-center justify-center">
            {/* Accordion Column */}
            <div className="xl:w-10/12 lg:w-10/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title10 justify-center flex flex-col items-center text-center">
              <h5 className="lg:ms-10 ms-0 text-primary-indigo">
                Frequently Asked Questions
              </h5>
              <h3 className="xl:!text-5xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[3.25rem]">
                If you don’t see an answer to your question,
                <br className="max-sm:hidden" /> please get in touch with us
                below.
              </h3>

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
                              className="w-full text-left text-[#343f52] text-[22px] font-semibold px-4 py-4 hover:text-[#605dba] focus:outline-none transition-all flex items-center gap-2"
                            >
                              <i
                                className={`fa-solid fa-chevron-down transition-transform duration-300 text-sm ${activeId === uniqueId ? "rotate-180" : ""
                                  }`}
                              ></i>
                              {item.question}
                            </button>
                            <div
                              className={`px-8 overflow-hidden transition-all duration-300 ${activeId === uniqueId
                                  ? "max-h-96 py-4"
                                  : "max-h-0 py-0"
                                }`}
                            >
                              <p
                                className="text-gray-900 text-lg text-left"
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
                              className="w-full text-left text-[#343f52] text-[22px] font-semibold px-4 py-4 hover:text-[#605dba] focus:outline-none transition-all flex items-center gap-2"
                            >
                              <i
                                className={`fa-solid fa-chevron-down transition-transform duration-300 text-sm ${activeId === uniqueId ? "rotate-180" : ""
                                  }`}
                              ></i>
                              {item.question}
                            </button>
                            <div
                              className={`px-8 overflow-hidden transition-all duration-300 ${activeId === uniqueId
                                  ? "max-h-96 py-4"
                                  : "max-h-0 py-0"
                                }`}
                            >
                              <p
                                className="text-gray-900 text-lg text-left"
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
