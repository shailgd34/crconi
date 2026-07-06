import Link from "next/link";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function HeroBanner({ title }) {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
    });
  }, []);

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-top bg-no-repeat relative z-0 
        md:min-h-[28rem] 
        max-md:min-h-[28rem] 
        max-sm:min-h-[28rem] 
        before:absolute before:inset-0 before:bg-black before:opacity-30"
      style={{ backgroundImage: "url(/assets/images/bg/pppic.webp)" }}
    >
      <div className="container max-sm:pt-12 pt-0">
        <div
          className="flex flex-wrap mx-[-15px] 
            md:min-h-[28rem] 
            max-md:min-h-[28rem] 
            max-sm:min-h-[28rem] 
            h-100 min-h-[28rem] pb-8 
            justify-center sm:justify-center
             max-sm:items-center max-sm:gap-8"
        >
          {/* Left Content */}
          <div className="xl:w-12/12 lg:w-12/12 md:w-12/12 sm:w-12/12 xxl:w-12/12 w-full flex justify-center flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
            <h2
              className="xl:!text-[3.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-bold !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="zoom-in"
              data-aos-delay="0"
            >
              {title}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
