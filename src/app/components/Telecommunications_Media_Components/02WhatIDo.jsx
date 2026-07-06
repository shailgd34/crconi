"use client";

import Link from "next/link";
import { servicesWhat } from "../data/services";

export default function WhatIDo() {
  return (
<section className="py-4 lg:py-20">
    <div className="container">
        <div className="flex flex-wrap mx-[-7.5px] !mt-[0px] !mb-[4rem] xl:!mb-[4rem] lg:!mb-[4rem] md:!mb-[4rem] items-center">
          
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] !mt-[50px] max-w-full pl-4 section-title8">
          <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                Trends and Challenges
              </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Innovate to ride the digital disruption wave  
            </h3>
            <p className="!mb-7 text-[16px] lg:text-[18px] text-gray-950">
              How you tackle the disruption presented by AI and the digital economy is just as
important as how you cut down additional complexity created by them. We
believe successfully navigating these trends and challenges will be paramount to
your competitiveness and profitability in the coming decade.
            </p>
           
            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden rounded-lg">
              <img
                className="w-full rounded-lg pr-0"
                srcSet="/assets/images/all-images/PicTm.webp"
                alt="img"
                src="/assets/images/all-images/PicTm.webp"
                width={800}
                height={925}
              />
            </figure>
          </div>
        </div>


        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-30px] !text-center">
      { servicesWhat.map((service, index) => (
        <div
          key={index}
          className="md:w-6/12 lg:w-3/12 xl:w-3/12 w-full flex flex-col flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] !mt-[30px] max-w-full justify-start items-center text-center"
        >
          <img src={service.src} srcSet={service.src} alt={service.title} className="w-12 h-12 mb-4 hover:-translate-y-1.5 transition-all duration-[400ms]" />
          <h4 className="font-semibold text-[20px] mb-3">{service.title}</h4>
          <p className="!mb-2 text-[16px] lg:text-[18px]">{service.description}</p>
        </div>
      ))}
    </div>
    </div>
</section>
  )
}
