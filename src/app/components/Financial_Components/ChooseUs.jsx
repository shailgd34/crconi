import React, { useState, useEffect } from "react";
import Link from "next/link";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackItems = [
  {
    heading: "Gen AI uplift and integration",
    body:
      "Gen AI has become ubiquitous in contemporary corporates. Our focus is more on sustainable returns that can be scaled and managed at an organisational level. What is more commonly offered by Gen AI solutions providers is small bursts of micro productivity, which often hide added technical debt, complexity and cost.",
  },
  {
    heading: "Banking operations",
    body:
      "Asynchronous customer and banker experiences, due to legacy core banking systems, interfacing with new age Gen AI front end tools, is now a paradox that needs to be resolved. Talk to us to see how we make this a seamless and value add experience for all.",
  },
  {
    heading: "Automated compliance management",
    body:
      " “Cost of Compliance” can become complex and can adversely impact middle and back office operations. We show you how to accurately and efficiently process policies and guidelines so you regain control of your compliance obligations, while providing data and insights to relevant teams.",
  },
  {
    heading: "Infrastructure, Systems and Gen AI technology",
    body:
      "Don’t get left behind in the new ways of working, where data, AI, operations and outcomes have to be intrinsically linked on your value chain. The best technology will assist but can also hinder if not assessed and integrated accurately. We show you how to choose the most relevant technology and how to drive value from it.",
  },
  {
    heading: "Operating model and Human capital",
    body:
      "Your operations and your people have to work as smoothly intermeshed components, enabled by technology. We have seen far too many times, the discrepancy in skills, roles and processes that negatively impact your operations. We show you how you can align skillsets with roles, decision points, processes and accelerate your operational cadence.",
  },
  {
    heading: "Data insights, Security and Value assurance",
    body:
      "Your data tells a story, if you let it. Hidden within it are insights about most aspects of your business. We show you how you can use your data to maintain a robust security posture, while easing the customer experience and creating all round value. We also provide assurance for vendor solution deployments, ensuring you are ready for today and a step ahead for tomorrow.",
  },
];


export default function ChooseUs() {
  const [items, setItems] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getFaqs = async () => {
      try {
        const res = await fetchFaqs();
        if (res && res.success && Array.isArray(res.data)) {
          const filtered = res.data
            .filter((item) => item.page === "Financial Services")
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
    <section className="wrapper" id="financebtn">
      <div className="container py-[4.5rem] xl:!py-[6rem] lg:!py-[5rem] md:!py-[5rem]">
        <div className="flex flex-wrap mx-[-15px]  xl:mx-[-20px] lg:mx-[-20px] items-center">
          <div className="xl:w-7/12 lg:w-7/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px]  max-w-full xl:!order-2 lg:!order-2">
            <div className="flex flex-wrap">
              <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full md:!ml-[16.66666667%] !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden flex justify-end">
                  <img
                    className="rounded-[0.4rem] w-full xl:w-[228px] h-auto xl:h-[237px] object-cover object-right"
                    srcSet="/assets/images/all-images/Pic 24.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic 24.webp"
                    width={300}
                    height={312}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden ">
                  <img
                    className="rounded-[0.4rem] w-[355px] h-[267px] object-cover"
                    srcSet="/assets/images/all-images/Pic25.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic25.webp"
                    width={350}
                    height={263}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full md:!ml-[8.33333333%] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden flex justify-end">
                  <img
                    className="rounded-[0.4rem] w-[355px] h-[230px] object-cover"
                    srcSet="/assets/images/all-images/Pic26.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic26.webp"
                    width={350}
                    height={226}
                  />
                </figure>
              </div>

              <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !self-start !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <img
                    className="rounded-[0.4rem] w-full xl:w-[228px] h-auto xl:h-[260px] object-cover"
                    srcSet="/assets/images/all-images/Pic 27.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic 27.webp"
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
                How we can help
              </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Crconi Digital offers services in the segments below.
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
                          className={`w-full text-left transition-colors duration-200 flex items-center gap-2 !text-[1.2rem] py-4 ${
                            openId === uniqueId
                              ? "text-dark font-semibold font-2xl"
                              : "hover:!text-indigo-primary"
                          }`}
                          aria-expanded={openId === uniqueId}
                          aria-controls={`tw-accordion-panel-${uniqueId}`}
                          id={`tw-accordion-header-${uniqueId}`}
                          type="button"
                        >
                          <span
                            className={`transition-transform mr-2 ${
                              openId === uniqueId ? "rotate-180" : "rotate-0"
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
                          openId === uniqueId
                            ? "max-h-96 opacity-100"
                            : "max-h-0 opacity-0 pointer-events-none"
                        } overflow-hidden`}
                        id={`tw-accordion-panel-${uniqueId}`}
                        aria-labelledby={`tw-accordion-header-${uniqueId}`}
                      >
                        <div
                          className="text-[16px] lg:text-[18px] font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[1rem_2.5rem_2.25rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem] text-gray-950"
                          dangerouslySetInnerHTML={{ __html: item.body }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {/*/.accordion */}
            <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/contact" className="group btn btn-primary1">
                  Find Out More
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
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
