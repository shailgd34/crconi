"use client";

import { features } from "../data/services";

export default function UpToDate() {
  return (
    <section className="wrapper py-8 lg:py-20 bg-white">
      <div className="container">
        <div className="flex flex-wrap mx-[-7.5px] items-center">
          <div className="xl:w-6/12 lg:w-6/12 sm:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <div className="flex flex-wrap !text-center gap-y-8 lg:gap-y-12 justify-center mb-20 lg:mb-0">
              {features.slice(0, 6).map((feature, index) => (
                <div
                  key={index}
                  className="w-6/12 md:w-6/12 lg:w-4/12 flex-none "
                >
                  <div
                    className="svg-bg svg-bg-lg !rounded-[0.8rem] !mb-4"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    {feature.svg}
                  </div>
                  <h4 className="!text-[18px]">{feature.title}</h4>
                </div>
              ))}
            </div>
          </div>


          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full section-title8 relative">
          <img src="/assets/images/all-images/doodle3.svg" alt=""  className="object-contain absolute -top-16 left-[60%] w-16 "/>
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Our thinking
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Get ready for what’s possible.
            </h3>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Realise the benefits that commercial innovation, technology and
              the power of artificial intelligence brings to your public service
              goals. Let your data serve you.
            </p>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Efficiency in governmental departments is not a buzz word. It is
              an enabler to providing cost effective services to a bigger
              recipient base while gathering insights that make you prepared for
              tomorrow. Let the data guide you.
            </p>
            <p className="!mb-3 text-[18px] font-normal text-gray-950">
              Achieve greater control of your operations while reducing the cost
              of oversight, reporting and compliance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
