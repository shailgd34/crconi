"use client";

import { ThinkingDns } from "../data/services";

export default function ThinkingSection() {
  return (
    <section className="wrapper py-8 lg:py-20 bg-white">
      <div className="container">
        <div className="flex flex-wrap mx-[-7.5px] items-start">
            <div className="xl:w-6/12 lg:w-6/12 sm:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full order-0 lg:order-0 mt-10 lg:mt-0">
            <h3 className="font-bold mb-8">Our Expertise</h3>
            <div className="flex flex-wrap !text-center gap-y-8 lg:gap-y-12 justify-center mb-0 mt-10  lg:mt-0">
              {ThinkingDns.slice(0, 6).map((feature, index) => (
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
                  <h4 className="!text-[18px] leading-none">{feature.title}</h4>
                </div>
              ))}
            </div>
          </div>
            <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full section-title8 relative pr-0 lg:pr-8">
          <img src="/assets/images/all-images/doodle3.svg" alt=""  className="object-contain absolute -top-16 d-none lg:d-block left-[60%] w-16 "/>
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Our thinking
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
             Delivering insights and capabilities in line with the challenges and needs of contemporary defence forces.
            </h3>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Today’s challenges need a unique combination of future focused thinking, coupled with cutting edge technologies that together enable speed of response in a variety of situations. <br/>
Understanding and enabling enhanced data intelligence and insights gives an edge to the user, in pre-empting and dealing with threats, both real and simulated.
            </p>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Our warfighters deserve access to deep, actionable insights and the capabilities to deliver on set goals.
            </p>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Our services are geared towards delivering on both.
            </p>
          </div>


          


          
        </div>
      </div>
    </section>
  );
}
