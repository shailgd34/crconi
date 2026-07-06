import React, { useState, useEffect } from "react";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackItems = [
  {
    heading: "Lower costs in acquiring capabilities",
    body: "Acquire insights into strategic sourcing and M&A and employ a zero-base strategy. Eliminate the gaps between functions, suppliers and programs while creating tailored acquisition pathways. Structure performance based contracts that incentivise suppliers to minimise TCO.",
  },
  {
    heading: "Reduced operational burdens",
    body: "Agentic operational workflows with a zero trust architecture, assisting in simplifying complex procurement, workforce skills mix and allocation, IT management and legacy system overhauls. Eliminate unnecessary oversight and administrative rework.",
  },
  {
    heading: "Faster documentation using Ai",
    body: "Reduce time and cost on documentation by deploying agent factories, implementing secure AI gateways to manage sensitive data and moving human roles from execution to direction and oversight. Create a culture of sovereign guardrails around data and AI to underpin this shift.",
  },
  {
    heading: "Simplified technology",
    body: "Access to distilled intelligence in high tempo multi-domain operational theatres. Fortified cyber defences that are unified, not scattered. Streamlined agentic technology that increases situational awareness and a disaggregated systems architecture that reduces single points of failure.",
  },

];

export default function WhatMeans() {
  const [items, setItems] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFaqs = async () => {
      try {
        const res = await fetchFaqs();
        if (res && res.success && Array.isArray(res.data)) {
          const filtered = res.data
            .filter((item) => item.page === "Defence and National Security")
            .map((item) => ({
              id: item.id,
              heading: item.question,
              body: item.answer,
            }));
          if (filtered.length > 0) {
            setItems(filtered);
            setLoading(false);
            return;
          }
        }
        setItems(fallbackItems);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
        setItems(fallbackItems);
      } finally {
        setLoading(false);
      }
    };
    getFaqs();
  }, []);

  const toggle = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section className="wrapper">
      <div className="container py-[4.5rem] xl:!py-[6rem] lg:!py-[5rem] md:!py-[5rem]">
        <div className="flex flex-wrap mx-[-15px]  xl:mx-[-20px] lg:mx-[-20px] items-center">
          <div className="xl:w-7/12 lg:w-7/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px]  max-w-full xl:!order-2 lg:!order-2 relative">
            <div
              className="absolute hidden xl:block lg:block md:block"
              style={{
                top: "50%",
                left: "50%",
                width: "170%",
                height: "auto",
                transform: "translate(-50%, -50%)",

              }}
            >
              <img
                className="w-full"
                alt="image"
                src="/assets/images/bg//blurry.png"
                width={1400}
                height={1080}
              />
            </div>
            <figure className="m-0 p-0 relative overflow-hidden rounded-lg xl:pl-10 image-overlay-hover">
              <img
                className="w-full rounded-lg pr-0"
                srcSet="/assets/images/all-images/Picd2.webp"
                alt="img"
                src="/assets/images/all-images/Picd2.webp"
                width={800}
                height={925}
              />
            </figure>

            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px] max-w-full section-title8 mt-12 lg:mt-0">
            <h5
              className="lg:ms-10 ms-0"
              data-aos="fade-up"
              data-aos-duration="1000"

            >
              What it means for you
            </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Lower capability acquisition costs and increased resources to mission accomplishment.
            </h3>
            <div className="accordion accordion-wrapper" id="accordionExample">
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
                items.map((item, idx) => {
                  const uniqueId = item.id || `item-${idx}`;
                  return (
                    <div
                      key={uniqueId}
                      className="card plain accordion-item mb-2 border border-slate-200 rounded-lg overflow-hidden"
                    >
                      <div className="card-header !mb-0 !p-[0_0_1.2rem_0] !border-0 !bg-inherit">
                        <button
                          onClick={() => toggle(uniqueId)}
                          className={`w-full text-left transition-colors duration-200 flex items-center gap-2 !text-[1.2rem] py-4 ${openId === uniqueId
                            ? "font-semibold font-2xl"
                            : "hover:!text-cutom-color5"
                            }`}
                          aria-expanded={openId === uniqueId}
                          aria-controls={`tw-accordion-panel-${uniqueId}`}
                          id={`tw-accordion-header-${uniqueId}`}
                          type="button"
                        >
                          <span
                            className={`transition-transform mr-4 ${openId === uniqueId ? "rotate-180 ml-0" : "rotate-0"
                              }`}
                          >
                            <span className="text-primary">
                              <i className="fa-solid fa-chevron-down text-base"></i>
                            </span>
                          </span>
                          {item.heading}
                        </button>
                      </div>
                      <div
                        className={`transition-all duration-300 accordion-collapse ${openId === uniqueId
                          ? "max-h-96 opacity-100"
                          : "max-h-0 opacity-0 pointer-events-none"
                          } overflow-hidden`}
                        id={`tw-accordion-panel-${uniqueId}`}
                        aria-labelledby={`tw-accordion-header-${uniqueId}`}
                      >
                        <div
                          className="text-normal font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[1rem_2.5rem_1.5rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem]"
                          dangerouslySetInnerHTML={{ __html: item.body }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {/*/.accordion */}

          </div>
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
