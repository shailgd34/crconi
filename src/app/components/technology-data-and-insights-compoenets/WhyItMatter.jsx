import React from "react";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/saicon7.svg",
    title: "Informed Strategy",
    description:
      "Gen AI can add more complexity and lower returns. Think ROI, complexity and scalability, not ease of integration.",
  },
  {
    icon: "/assets/images/all-images/saicon8.svg",
    title: "Realistic Roadmaps",
    description:
      "Siloed insights will create complexity and inconsistencies. Edge analytics will reduce costs and improve accuracy.",
  },
  {
    icon: "/assets/images/all-images/saicon9.svg",
    title: "Innovate through Disruption",
    description:
      "Governance and security for Data and technology platforms will get more complex. We show you how to simplify this paradigm.",
  },
  {
    icon: "/assets/images/all-images/saicon10.svg",
    title: "Less hype, more value",
    description: "Your data infrastructure has to scale to support evolving needs. Plug and Play type solutions are a red flag.",
  },
  {
    icon: "/assets/images/all-images/saicon10.svg",
    title: "Less hype, more value",
    description: "AI Decision making accountability and transparency will soon be a Must Have and early adopters shall thrive.",
  },
  {
    icon: "/assets/images/all-images/saicon10.svg",
    title: "Less hype, more value",
    description: "Technology sourcing will get incredibly crucial to success. We show you how to think smart and not lose the forest for the trees.",
  },

];

export default function WhyItMatter() {
  return (
    <section className="about-us bg-white pb-12 lg:pb-20">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px] md:mx-[-20px] xl:mx-[-35px] items-center">
          {/* Left Column (Images) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full ">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] !mt-[-25px]">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <img
                    className="rounded-[0.4rem] w-full h-[228px] object-cover"
                    srcSet="/assets/images/all-images/tdpic2.webp"
                    alt="img"
                    src="/assets/images/all-images/tdpic2.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden text-center flex justify-center">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/tdpic3.webp"
                    alt="img"
                    src="/assets/images/all-images/tdpic3.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              <div className="w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="!rounded-[.4rem] xl:!mx-5 image-overlay-hover relative overflow-hidden flex justify-center">
                  <img
                    className="!rounded-[.4rem] w-full"
                    srcSet="/assets/images/all-images/tdpic4.webp"
                    alt="img"
                    src="/assets/images/all-images/tdpic4.webp"
                    width={560}
                    height={285}
                  />
                </figure>
              </div>
            </div>
          </div>

          {/* Right Column (Text) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title8 pl-2 lg:pl-8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Why it matters
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Intelligent technology coupled with insightful data,
opens new avenues of growth, scale, impact and returns.
            </h3>
            <p className="text-[18px] mb-2">Your technology investments must align potential with reality, while ensuring
promises and hype are controlled by experienced hands that have delivered
valuable outcomes. Most organisations do not lack the technology or the
tools, they lack the structure and methods, to achieve their strategic goals.</p>

            <div className="flex flex-wrap mx-[-15px]  lg:mx-[-20px]">
          {IndustriesData.map((item, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-6/12 xl:w-6/12 w-full flex-[0_0_auto] !px-[15px] max-w-full xl:!px-[20px] lg:!px-[20px] !mt-[40px]"
            >
              <div className="flex flex-start gap-2">
                <span><i class="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i></span>
                <div>
                  
                  <p className="!mb-0 text-[18px]">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
