import React from "react";
import { servicesCloud } from "../data/services";



export default function Services() {
  return (
<section id="howwe" className="wrapper bg-[#282B31] text-[#cacaca]">
  <div className="container py-[5rem] xl:py-[7rem]">
    <div className="flex flex-col lg:flex-row gap-8">
      
      {/* LEFT Sticky Column */}
      <div className="lg:w-1/3 w-full">
        <div className="lg:sticky lg:top-24 section-title9">
          <h5 className="lg:ms-10 ms-0  aos-init aos-animate !text-white mb-3">
            How we can help
          </h5>
          <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem] text-white">
            Our full service offerings are specifically
            designed to meet the unique needs of your business.
          </h3>
        </div>
      </div>

      {/* RIGHT Scrollable Column */}
      <div className="lg:w-2/3 w-full">
        <div className="flex flex-wrap -mx-4">
          {servicesCloud.map((service, index) => (
            <div
              key={index}
              className="w-full md:w-1/2 pr-6 mt-[45px]"
            >
              <div className="flex items-start">
                <img
                  src={service.icon}
                  alt={service.title}
                  width={64}
                  height={64}
                  className="mr-5 w-16 h-16 object-contain hover:-translate-y-1.5 transition-all duration-[400ms]"
                />
                <div>
                  <h4 className="text-white mb-2 font-semibold text-[20px]">
                    {service.title}
                  </h4>
                  <p className="mb-0 text-[#cacaca] text-[16px] lg:text-[18px]">
                    {service.description}
                  </p>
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
