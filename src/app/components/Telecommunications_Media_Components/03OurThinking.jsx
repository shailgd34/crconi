"use client";

import { Thinking } from "../data/services";

export default function OurThink() {
  return (
    <section className="wrapper py-8 lg:py-20 bg-white">
      <div className="container">
        <div className="flex flex-wrap mx-[-7.5px] items-center">
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full section-title8 relative pr-0 lg:pr-8">
          <img src="/assets/images/all-images/doodle3.svg" alt=""  className="object-contain absolute -top-16 d-none lg:d-block left-[60%] w-16 "/>
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Our thinking
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Connecting the dots – one step at a time
            </h3>
            <p className="!mb-3 text-[16px] lg:text-[18px] font-normal text-gray-950">
              For telecommunications and Media organisations, it’s a new paradigm in user expectations and experiences. More is expected, sooner at a faster speed and across multiple devices.
            </p>
            <p className="!mb-3 text-[16px] lg:text-[18px] font-normal text-gray-950">
              And all of this with a level of consistent user experience along the way.
            </p>
            <p className="!mb-3 text-[16px] lg:text-[18px] font-normal text-gray-950">
              We believe data, technology integrations, omnichannel operations and seamless customer journeys are key to revenue growth and customer retention. Utilising contemporary artificial intelligence models and agents needs to add value and reduce overheads, which is not the case in many situations.
            </p>
          </div>


          <div className="xl:w-6/12 lg:w-6/12 sm:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <div className="flex flex-wrap !text-center gap-y-8 lg:gap-y-12 justify-center mb-0 lg:mb-0">
              {Thinking.slice(0, 6).map((feature, index) => (
                <div
                  key={index}
                  className="w-6/12 md:w-6/12 lg:w-4/12 flex-none "
                >
                  <div
                    className="svg-bg svg-bg-lg !rounded-[0.8rem] !mb-4 hover:-translate-y-1.5 transition-all duration-[400ms]"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    <img src={feature.iconClass}  srcSet={feature.iconClass} alt={feature.title} className="w-12 h-12" />
                  </div>
                  <h4 className="!text-[20px]">{feature.title}</h4>
                </div>
              ))}
            </div>
          </div>


          
        </div>
      </div>
    </section>
  );
}
