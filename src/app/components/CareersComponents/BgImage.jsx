"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function BgImage() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
    });
  }, []);

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-center bg-no-repeat relative z-0 
    md:min-h-[34rem] 
    max-md:min-h-[34rem] 
    max-sm:min-h-[40rem] 
    before:absolute before:inset-0 before:bg-black before:opacity-70"
      style={{ backgroundImage: "url(/assets/images/all-images/capic6.webp)" }}
    >
      <div className="container h-full">
        <div
          className="flex flex-wrap items-center h-full 
      max-sm:flex-col 
      justify-center md:min-h-[34rem] 
    max-md:min-h-[34rem] 
    max-sm:min-h-[40rem] "
        >
          {/* Left Content */}
          <div className="xl:w-8/12 lg:w-8/12 md:w-10/12 sm:w-12/12 xxl:w-6/12 w-full flex justify-end flex-col !px-[15px] max-w-full text-center items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
            <h6
              className="text-white uppercase text-center mb-4 tracking-[0.2em] w-full"
              data-aos="fade-down"
              data-aos-delay="-200"
              data-group="welcome"
            >
              Possibility has no boundaries
            </h6>
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-medium !leading-[1.4] !tracking-[-0.035em] xl:!pr-5 xxl:!pr-0"
              data-aos="fade"
              data-aos-delay="-200"
              data-group="welcome"
            >
              Gain hands-on expertise and diverse experiences while bringing
              your whole self, every day, in pursuit of solving the most complex
              challenges.
            </h2>

            <div className="flex justify-center w-full">
                <div className="mt-8 flex flex-wrap gap-2 relative justify-center">
                <Link href="#digitbutton" className="group btn bg-white text-dark px-6 py-3">
                  Join Us
                  
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
