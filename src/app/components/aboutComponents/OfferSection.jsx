"use client";

import React from "react";
import { useState } from "react";
import Link from "next/link";

const items = [
  {
    heading: "From Ideas to Outcomes",
    body: "We reimagine and reengineer capabilities achieving phenomenal growth, improved staff engagement and value add automation. Throughout this journey, we ensure we focus on your North Star, so change and growth is by design, sustainable and follows a purposeful trajectory. Ask us how.",
  },
  {
    heading: "Mastering the Agentic Age",
    body: "The frenzy of activity around AI can be daunting and may even cause inefficiencies. We understand your goals and whether and how any AI capability may assist. We will advise you where a traditional solution will work far better and if/when an AI upscale is needed including a robust “Responsible AI” capability.",
  },
  {
    heading: "Connecting Technology and People",
    body: " We have seen far too many times, how a shiny new technology does not deliver stated benefits because the people aspect is ignored or sidelined. Your people are your driving force in any technology uplift. We show you how they can be co-partners in a transformation, that benefits them, the organisation and ultimately your target client base.",
  },
  
];

export default function OfferSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="wrapper" id="financebtn">
      <div className="container py-[4.5rem] xl:!py-[6rem] lg:!py-[5rem] md:!py-[5rem]">
        <div className="flex flex-wrap mx-[-15px]  xl:mx-[-20px] lg:mx-[-20px] items-center">
          <div className="xl:w-7/12 lg:w-7/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px]  max-w-full xl:!order-2 lg:!order-2">
            <div className="flex flex-wrap">
              <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full md:!ml-[16.66666667%] !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden flex justify-end">
                  <img
                    className="rounded-[0.4rem] w-full xl:w-[228px] h-auto xl:h-[237px] object-cover object-right"
                    srcSet="/assets/images/all-images/abpic2.webp"
                    alt="img"
                    src="/assets/images/all-images/abpic2.webp"
                    width={300}
                    height={312}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden ">
                  <img
                    className="rounded-[0.4rem] w-[355px] h-[267px] object-cover"
                    srcSet="/assets/images/all-images/abpic3.webp"
                    alt="img"
                    src="/assets/images/all-images/abpic3.webp"
                    width={350}
                    height={263}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full md:!ml-[8.33333333%] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden flex justify-end">
                  <img
                    className="rounded-[0.4rem] w-[355px] h-[230px] object-cover"
                    srcSet="/assets/images/all-images/abpic4.webp"
                    alt="img"
                    src="/assets/images/all-images/abpic4.webp"
                    width={350}
                    height={226}
                  />
                </figure>
              </div>

              <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !self-start !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <img
                    className="rounded-[0.4rem] w-full xl:w-[228px] h-auto xl:h-[260px] object-cover"
                    srcSet="/assets/images/all-images/abpic5.webp"
                    alt="img"
                    src="/assets/images/all-images/abpic5.webp"
                    width={300}
                    height={338}
                  />
                </figure>
              </div>
            </div>

            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px] max-w-full section-title8 mt-12 lg:mt-0">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              How we work
            </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              We provide unique insights and proven delivery methods,
accelerating the journey from ambition to tangible outcomes.
            </h3>
            <div className="accordion accordion-wrapper" id="accordionExample">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="card plain accordion-item mb-2 border border-slate-200 rounded-lg overflow-hidden"
                >
                  <div className="card-header !mb-0 !p-[0_0_1.2rem_0] !border-0 !bg-inherit">
                    <button
                      onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                      className={`w-full text-left transition-colors duration-200 flex items-center gap-2 !text-[1.2rem] py-4 ${
                        openIndex === idx
                          ? "text-dark font-semibold font-2xl"
                          : "hover:!text-indigo-primary"
                      }`}
                      aria-expanded={openIndex === idx}
                      aria-controls={`tw-accordion-panel-${idx}`}
                      id={`tw-accordion-header-${idx}`}
                      type="button"
                    >
                      <span
                        className={`transition-transform mr-2 ${
                          openIndex === idx ? "rotate-180" : "rotate-0"
                        }`}
                      >
                        <span className="text-primary">
                          <i className="fa-solid fa-chevron-down text-base ml-2"></i>
                        </span>
                      </span>
                      {item.heading}
                    </button>
                  </div>
                  <div
                    className={`transition-all duration-300 accordion-collapse ${
                      openIndex === idx
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0 pointer-events-none"
                    } overflow-hidden`}
                    id={`tw-accordion-panel-${idx}`}
                    aria-labelledby={`tw-accordion-header-${idx}`}
                  >
                    <div className="text-[16px] lg:text-[18px] font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[1rem_2.5rem_2.25rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem] text-gray-950">
                      {item.body}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
