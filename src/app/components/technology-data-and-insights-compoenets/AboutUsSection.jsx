import React from "react";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/tdicon6.svg",
    title: "Technology and Gen AI Operating Model.",
    description:
      "Build technology foundations that fuel lasting value and growth. Integrate systems more tightly so value flows seamlessly.",
  },
  {
    icon: "/assets/images/all-images/tdicon7.svg",
    title: "Enterprise Architecture & Governance.",
    description:
      "Enable scaling at speed through agentic architecture powered by digital governance. Serve your users better.",
  },
  {
    icon: "/assets/images/all-images/tdicon8.svg",
    title: "Data and Digital Platforms.",
    description:
      "Thrive with enriched, actionable and democratised data insights delivered through on demand platforms.",
  },
  {
    icon: "/assets/images/all-images/tdicon9.svg",
    title: "Technology Delivery Blueprint.",
    description:
      "Minimise cost and rework by deploying reusable patterns and playbooks for industry standard technology delivery.",
  },
  {
    icon: "/assets/images/all-images/tdicon10.svg",
    title: "Systems Efficiencies and Automation.",
    description: "Eliminate process and systems redundancies while leveraging Gen AI for optimisation. Automate low value tasking.",
  },
  {
    icon: "/assets/images/all-images/tdicon11.svg",
    title: "Technology Cost Management.",
    description: "Understand the lifecycle costs of initiatives by acquiring detailed and accurate technology and S&M costings.",
  },

];

export default function AboutUsSection() {
  return (
    <>
    <section className="about-us bg-white pb-12 lg:pb-20 lg:pt-20 pt-12 " id="td-help">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px] md:mx-[-20px] xl:mx-[-35px] items-center">
          {/* Left Column (Images) */}
          

          {/* Right Column (Text) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] mb-6 max-w-full section-title8 pl-2 lg:pl-8 order-2 lg:order-1">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
             How we can help
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Rebalance your technology and data towards value and ROI
            </h3>
            <p className="mb-4 text-[16px] lg:text-[18px]">Our expertise enables organisations to chart a path from strategy to
technology and data redesign with an emphasis on scaling, longevity and
accelerating ROI. Let us show you how</p>

            <div className="flex flex-wrap mx-[-15px]  lg:mx-[-20px]">
          {IndustriesData.map((item, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-6/12 xl:w-6/12 w-full flex-[0_0_auto] !px-[15px] max-w-full xl:!px-[20px] lg:!px-[20px] mt-3"
            >
              <div className="flex flex-start gap-3">
                <div className="w-8 h-8 shrink-0">
  <img
    src={item.icon}
    alt={item.title}
    className="w-full h-full object-contain object-center hover:-translate-y-1.5 transition-all duration-[400ms]"
  />
</div>
                <div>
                   <h4 className="!text-[20px] font-medium pb-2">{item.title}</h4> 
                  <p className="!mb-0 text-[16px] lg:text-[18px]">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
          </div>

          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full relative order-1 lg:order-2 ">
          <div
  className="shape bg-soft-primary rounded-circle rellax w-44 h-44 d-none d-lg-block"
  data-rellax-speed="1"
  style={{
    top: "-2rem",
    right: "-1.9rem",
    transform: "translate3d(0px, -6px, 0px)",
    borderRadius: "50%",
    zIndex: "1",
  }}
></div>

          <div className="flex flex-wrap !relative overlap-grid-2">
              <div className="item xl:w-[100%] xl:z-[3] lg:w-[100%] lg:z-[3] lg:!mt-0 md:w-[10%] md:z-[3] md:ml-[0%] md:!mt-0">
                <figure className="!rounded-[.8rem] shadow-[0_0_1.25rem_rgba(30,34,40,0.04)] relative ">
                  <video
                    className="w-full h-auto rounded"
                    src="/assets/videos/tdvideo1.mp4"
                    width={625}
                    height={590}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </figure>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
    
    </>
  );
}
