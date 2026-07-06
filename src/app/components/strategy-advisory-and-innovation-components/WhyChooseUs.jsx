import React from "react";
import { useState } from "react";

const items = [
  {
    heading: "Digital First Operating Model",
    body: "Design an operating model with data, Gen AI and technology at its core. A powerful combination is where you couple an agentic architecture with a digital first operational structure. We show you how.",
  },
  {
    heading: "Agile and Resilient Organisational Design",
    body: "Contemporary technologies need an equally relevant organisational design to ensure you achieve your strategic goals. We design your organisational structure to optimise value and returns.",
  },
  {
    heading: "Technology Stack and Vendor Advisory",
    body: "Legacy technologies and vendor support and maintenance arrangements hamper a digital first and Gen AI strategy. Let us show you how to optimise your tech stack and vendor arrangements so you stay ahead of the competition.",
  },
  {
    heading: "Innovative Growth Strategies",
    body: "Global shifts in customer behaviours and expectations, including adoption of technologies can be dizzying. Our deep advisory expertise enables innovative thinking that unlocks unique growth opportunities and empowers you to plan for and capitalise off them.",
  },
  {
    heading: "Ways of Working and Workforce Economics Advisory",
    body: "A digital organisation needs a digitally aware and enabled workforce. Your ways of working and associated economies have to be aligned with your strategy and goals. Let us show you how to redesign your operational cadence and workforce mix for maximum value creation.",
  },
];

export default function WhyChooseUs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="wrapper bg-white" id="how-we-can-help">
      <div className="container py-[4.5rem] xl:!py-[6rem] lg:!py-[5rem] md:!py-[5rem]">
        <div className="flex flex-wrap mx-[-15px]  xl:mx-[-20px] lg:mx-[-20px] items-center">
          <div className="xl:w-7/12 lg:w-7/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px]  max-w-full xl:!order-2 lg:!order-2 relative">
            {/* <div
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
            </div> */}
             <figure className="!rounded-[.4rem] shadow-[0_0_1.25rem_rgba(30,34,40,0.04)] relative">
                  <video
                    className="w-full h-auto"
                    src="/assets/videos/savideo1.mp4"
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
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] !px-[15px] max-w-full section-title8 mt-12 lg:mt-0">
            <h5
              className="lg:ms-10 ms-0"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              How we can help
            </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Drive competitive advantage through innovative digital strategies
              that are pragmatic and are underpinned by harnessing the potential
              of your core capabilities and your target markets.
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
                          ? "font-semibold font-2xl"
                          : "hover:!text-cutom-color5"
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
                          <i className="fa-solid fa-chevron-down text-base"></i>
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
                    <div className="text-normal font-normal card-body flex-[1_1_auto] pb-2 xl:!p-[1rem_2.5rem_1.5rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem]">
                      {item.body}
                    </div>
                  </div>
                </div>
              ))}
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
