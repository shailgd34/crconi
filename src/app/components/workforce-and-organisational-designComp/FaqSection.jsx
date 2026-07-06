"use client";

import React, { useState, useEffect } from "react";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackFaqData = [
  {
    question: "How do you enable an effective organisational design?",
    answer: `Our experience shows that organisational design works best when aligned with an operating model. 
    Shuffling the deck chairs through organisational design alone will not resolve underlying issues with operations, 
    technology, or processes. We provide a blueprint that enables successful organisational design and operations.`,
  },
  {
    question: "Do you partner with workforce and organisational design vendors?",
    answer: `Yes, we partner with leading vendors, where required, to offer fit-for-purpose organisational design and 
    workforce capability that leverages current technologies and achieves your stated goals. We ensure any organisational 
    design is paired with a corresponding operating model that maximises benefits.`,
  },
  {
    question: "Do you offer workforce benchmarking or maturity assessments?",
    answer: `Yes, and our experience tells us that these activities can make a significant difference, ensuring a realistic 
    and achievable set of outcomes. It’s important to know where you stand, especially compared to peers, before committing 
    to investments and major workforce or operations redesign initiatives that can fundamentally impact your organisation.`,
  },
  {
    question: "Do you provide leadership or team performance development?",
    answer: `Yes, we believe the most effective teams share a vision, clear goals, and strong collaboration. Our experience 
    in learning design and delivery gives us insights into how your teams operate and how to enhance their performance. 
    We provide toolkits that empower you to drive accelerated organisational benefits.`,
  },
  {
    question: "Do you include Gen AI in your solutions?",
    answer: `Yes, and this should be a non-negotiable. The power of Gen AI to provide various models and options for your 
    workforce and organisational design journey helps you understand what works best before committing resources. 
    Our Gen AI workforce and organisational design toolkit allows you to reduce overheads while creating new revenue opportunities.`,
  },
  {
    question: "Do you offer advisory or assurance services?",
    answer: `Yes, and a full advisory engagement is highly recommended before embarking on major workforce or organisational 
    design changes, such as mergers or cost optimisation programs. Our comprehensive assurance services ensure that your 
    delivered workforce or organisational design meets or exceeds your stated requirements.`,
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
            (item) => item.page === "Workforce and Organisational Design"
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
            <div className="xl:w-11/12 lg:w-11/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title10 justify-center flex flex-col items-center text-center">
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
