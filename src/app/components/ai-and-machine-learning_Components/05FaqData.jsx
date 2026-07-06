"use client";

import React, { useState, useEffect } from "react";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackFaqData = [
  {
    question: "How do I know what AI service I need?",
    answer:
      "We will consult with you to understand where you currently are in your AI journey and what your specific needs are. Utilising our industry experts, we will then provide a strategy and roadmap that best meets your needs. Gen AI rollouts need to scale to realise their full potential. We will show you how.",
  },
  {
    question: "Do you provide a bespoke AI service?",
    answer:
      "Yes, we do not recommend a solution until we have fully understood your requirements, and agreed a scalable, long term value generating Gen AI outcome for you. We can also provide a purely Advisory service that you can utilise to deliver a Gen AI solution with a partner of your choice.",
  },
  {
    question: "Do you implement AI solutions?",
    answer:
      "Yes, we have an experienced team that can work with you all the way from an early Strategy and Vision engagement, through to designing, building, deploying and operationalising a custom AI solution. We use proven techniques to ensure scalable and org wide effects of your Gen AI solutions that lead to tangible cost and time savings, while gathering intelligent insights.",
  },
  {
    question: "Isn't a lot of AI just hype?",
    answer:
      "That depends on how it is utilised and to achieve what goals. We are definitely seeing instances where short term gains lead to long term technical debt and rising costs to “manage” issues caused by AI. This is usually due to short term thinking. We show you how to avoid this and realise long term benefits.",
  },
  {
    question: "What benefits can I expect from Gen AI?",
    answer:
      "The most common use cases are the most flawed unfortunately. Think chatbots, text to speech, image generation etc. These cause AI silos in operations. Value is fragmented and unrealised. An agentic architecture combined with a reimagined Operating Model is needed, to deliver significant value as envisioned. You can then expect intelligent automation and reasoning capabilities leading to improved operational outcomes and lower costs.",
  },
  {
    question: "Do you work with industry AI tools?",
    answer:
      "Yes, we work with industry leaders such as Open AI’s ChatGPT, IBM Watson, Microsoft CoPilot, Google Gemini, SS&C Blue Prism and many others, to find the most optimum agentic AI solution for you. A proper agentic AI solution needs to consider a combination of tools, methods, operational changes and people upskilling, to have the desired impact. We will show you how.",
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
            (item) => item.page === "Artificial Intelligence Solutions"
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
            <div className="xl:w-9/12 lg:w-9/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title10 justify-center flex flex-col items-center text-center">
              <h5 className="lg:ms-10 ms-0 text-primary-indigo">Frequently Asked Questions</h5>
              <h3 className="xl:!text-5xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[3.25rem]">
                If you don’t see an answer to your question,<br className="max-sm:hidden" /> please get in touch with us below.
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
                              className={`px-8 overflow-hidden transition-all duration-300 ${activeId === uniqueId ? "max-h-96 py-4" : "max-h-0 py-0"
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
                              className={`px-8 overflow-hidden transition-all duration-300 ${activeId === uniqueId ? "max-h-96 py-4" : "max-h-0 py-0"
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
