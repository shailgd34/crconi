import React from "react";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/saicon7.svg",
    title: "Informed Strategy",
    description:
      "Strategise based on accurate and current data and insights. Leverage your strengths and harness the right opportunities.",
  },
  {
    icon: "/assets/images/all-images/saicon8.svg",
    title: "Realistic Roadmaps",
    description:
      "Define success and how you will achieve it. We show you how to use your data and augment it with peer and competitor information.",
  },
  {
    icon: "/assets/images/all-images/saicon9.svg",
    title: "Innovate through Disruption",
    description:
      "Thrive by using disruption to generate ideas and directions. Let us show you how.",
  },
  {
    icon: "/assets/images/all-images/saicon10.svg",
    title: "Less hype, more value",
    description: "Sift through the minefield of Gen AI and technology vendors to achieve the right fit for your organisation.",
  },

];

export default function AboutUsSection() {
  return (
    <section className="about-us bg-white pb-12 lg:pb-20 lg:pt-20 pt-12">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px] md:mx-[-20px] xl:mx-[-35px] items-center">
          {/* Left Column (Images) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full ">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] !mt-[-25px]">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <img
                    className="rounded-[0.4rem] w-full h-[228px] object-cover"
                    srcSet="/assets/images/all-images/sapic2.webp"
                    alt="img"
                    src="/assets/images/all-images/sapic2.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden text-center flex justify-center">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/sapic3.webp"
                    alt="img"
                    src="/assets/images/all-images/sapic3.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              <div className="w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="!rounded-[.4rem] xl:!mx-5 image-overlay-hover relative overflow-hidden flex justify-center">
                  <img
                    className="!rounded-[.4rem] w-full"
                    srcSet="/assets/images/all-images/sapic4.webp"
                    alt="img"
                    src="/assets/images/all-images/sapic4.webp"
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
              Make impactful decisions, assisted by our deep industry expertise
              and insights.
            </h3>

            <div className="flex flex-wrap mx-[-15px]  lg:mx-[-20px]">
          {IndustriesData.map((item, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-6/12 xl:w-6/12 w-full flex-[0_0_auto] !px-[15px] max-w-full xl:!px-[20px] lg:!px-[20px] !mt-[40px]"
            >
              <div className="flex flex-start gap-4">
                <div className="w-16 h-16 shrink-0">
  <img
    src={item.icon}
    alt={item.title}
    className="w-full h-full object-contain object-center hover:-translate-y-1.5 transition-all duration-[400ms]"
  />
</div>
                <div>
                  <h4 className="!text-2xl font-semibold pb-2">{item.title}</h4>
                  <p className="!mb-0">{item.description}</p>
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
