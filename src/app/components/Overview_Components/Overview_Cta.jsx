"use client";
import React from "react";
import Link from "next/link";

export default function OverviewCta() {
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="max-w-[90%] lg:max-w-[70%] mx-auto">
        <div
          className="wrapper image-wrapper bg-auto no-overlay bg-image !text-center bg-map bg-[center_center] bg-no-repeat !bg-scroll relative z-0 rounded-lg p-8 lg:p-24 bg-white"
          style={{ backgroundImage: "url(/assets/images/bg/map.png)" }}
        >
          <div className="xl:!py-[8rem] lg:!py-[8rem] md:!py-[6rem]">
            <div className="flex flex-wrap mx-[-15px]">
              <div className="xl:w-11/12 xxl:w-9/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto">
                <h3
                  className="
    font-semibold leading-[1.2em] mb-6
    text-2xl sm:text-3xl md:text-4xl lg:text-[2.3rem] xl:text-[2.8rem]
    px-2 sm:px-4 lg:px-8 xl:px-[2rem]
  "
                >
                  See how our creative strategies, innovation and proven
                  expertise takes your organisation to new levels of success.
                </h3>
              </div>
              {/* /column */}
            </div>
            {/* /.row */}
            <div className="flex gap-3 justify-center ">
              <div className=" mt-4 flex flex-wrap gap-2 relative justify-center">
                <Link href="/contact" className="group btn btn-primary1">
                  Get Started
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>
          {/* /.container */}
        </div>
      </div>
    </section>
  );
}
