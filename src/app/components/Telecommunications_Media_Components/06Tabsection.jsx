import React, { useState, useEffect } from "react";
import Link from "next/link";
import { color } from "@/assets/libs/libs/tailwindcss/src/util/dataTypes";
import { fetchFaqs } from "@/services/api/faqs";

const fallbackItems = [
  {
    heading: "Increased engagement",
    body: "Lower churn, increased brand affiliation, lower cost to service, diversified product and service offerings. To scale and grow, lean on industry players that complement and accentuate your core product and service offerings. We show you how to “outsource” your costs and keep revenues in house.",
  },
  {
    heading: "Reduced operational burdens",
    body: "Agentic AI, Edge insights, on demand technology and automated decision making are just some examples of how you can sizeably reduce your operational burden. Let us show you how to start and scale towards a leaner and highly profitable operational footprint.",
  },
  {
    heading: "Broader revenue base",
    body: "Utilise the influence, reach and impact of social media, product placements, strategic partnerships and horizontal diversification to broaden your revenue base. Our expertise will inform you about the most impactful and lucrative roadmap to diversifying your revenues and increasing your brand value along the way.",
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
            .filter((item) => item.page === "Telecommunications & Media")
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
    <section className="wrapper bg-[#282B31]">
      <div className="container py-[4.5rem] xl:!py-[6rem] lg:!py-[5rem] md:!py-[5rem]">
        <div className="flex flex-wrap mx-[-15px]  xl:mx-[-20px] lg:mx-[-20px] items-center">
          <div className="xl:w-7/12 lg:w-7/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px]  max-w-full xl:!order-2 lg:!order-2">
            <figure className="m-0 p-0 relative overflow-hidden rounded-lg xl:pl-10 ">
              <video
                className="w-full h-auto"
                src="/assets/videos/Melbournesunset1.mp4"
                width={625}
                height={590}
                autoPlay
                loop
                muted
                playsInline
              />
            </figure>

            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px] max-w-full section-title9 mt-12 lg:mt-0">
            <h5
              className="lg:ms-10 ms-0 !text-white"
              data-aos="fade-up"
              data-aos-duration="1000"
              
            >
              What it means for you
            </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem] text-white">
              Meet your customer expectations early and profitably.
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
                              ? "text-white font-semibold font-2xl"
                              : "hover:!text-cutom-color5"
                          }`}
                          style={{ color: "#fff" }}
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
                          className="text-[16px] lg:text-[18px] font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[1rem_2.5rem_2.25rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem] text-white"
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
