"use client";

import React from "react";
import Link from "next/link";
import CareersForm from "./CareersForm";
export default function CareersContact() {
  return (
    <section className="wrapper py-8 lg:pb-20 bg-white">
      <div className="container ">
        {/*/.row */}
        <div className="flex flex-wrap mx-[-7.5px] items-center p-4 gap-y-4 lg:p-8 ">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden">
              <img
                className="w-full pr-0 sm:pr-12 h-[400px] lg:h-[700px] object-cover"
                srcSet="/assets/images/all-images/capic7.webp"
                alt="img"
                src="/assets/images/all-images/capic7.webp"
               
              />
            </figure>
          </div>
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px]  max-w-full section-title8">
            <h5
              className="lg:ms-10 ms-0 font-bold"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Get in touch
            </h5>

            <h3 className="xl:!text-2xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-medium tracking-normal !mb-[1.25rem]">
              Tell us more about yourself, including providing a CV, so we get
              to know you. Crconi Digital is always hiring for a variety of
              roles, and we will be more than happy to get in touch and have a
              conversation with you.
            </h3>
           <CareersForm/>
            
            {/*/.row */}
          </div>
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
