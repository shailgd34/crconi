"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

const OverviewBanner = () => {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in OverviewBanner:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadPageContents();

    AOS.init({
      once: true,
      duration: 800,
    });
  }, []);

  const overviewData = pageContents?.data?.find(
    (page) => page.id === "1"
  ) || pageContents?.data?.find(
    (page) => page.id === "1" || page.page_path === "/overview/" || page.page_name === "Overview Page"
  );

  const heroBgUrl = overviewData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${overviewData.hero_image.path}`
    : "/assets/images/bg/overview1.webp";

  return (
    <>
      <section
        className="wrapper image-wrapper bg-cover bg-center bg-no-repeat relative z-0 
        md:min-h-[40rem] 
        max-md:min-h-[38rem] 
        max-sm:min-h-[42rem] 
        before:absolute before:inset-0 before:bg-black before:opacity-30"
        style={{ backgroundImage: `url(${heroBgUrl})` }}
      >
        <div className="container max-sm:pt-12 pt-0 pb-12">
          <div
            className="flex flex-wrap mx-[-15px] 
            md:min-h-[40rem] 
            max-md:min-h-[38rem] 
            max-sm:min-h-[38rem] 
            h-100 min-h-[38rem] pb-8 
            max-sm:flex-col 
            justify-end"
          >
            {/* Left Content */}
            <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex justify-end flex-col px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.8rem] text-white font-normal leading-tight tracking-[-0.035em] mb-4 mt-0 xl:mt-5 lg:mt-5 xl:pr-5 xxl:pr-0"
                data-aos="zoom-in"
                data-aos-delay="-200"
                data-group="welcome"
              >
                {overviewData?.heading_one?.heading_one_line_1 || "Write the next chapter in your"}{" "}
                <span className="font-semibold block text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.4rem]">
                  {overviewData?.heading_one?.heading_one_line_2 || ""}
                </span>
              </h2>

              <div
                className="flex gap-3 max-sm:justify-center "
                data-aos="slide-down"
                data-aos-delay="2000"
              >
                <div className="mt-8 lg:mt-60 flex flex-wrap gap-2 relative pl-0 lg:pl-24">
                  <Link href="#howwecanhelp" className="group btn btn-primary1">
                    Read More
                    <span className="btn-primary1-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex items-end px-[15px] max-w-full text-left max-sm:items-center max-sm:text-center flex-col justify-end">
              <h2
                className="
    text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] xl:text-[2.8rem] 
    text-white font-normal 
    leading-tight sm:leading-snug md:leading-snug lg:leading-[1.4] xl:leading-[1.5] 
    tracking-[-0.035em] mb-4 mt-0 xl:mt-5 lg:mt-5 xl:pr-5 xxl:pr-0 pl-0
  "
                data-aos="zoom-in"
                data-aos-delay="1300"
                data-group="welcome"
              >
                {overviewData?.heading_two?.heading_two_line_1 || "turn your goals into reality with"}{" "}
                <br className="max-sm:hidden" />
                <span className="font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] xl:text-[3.4rem]">
                  {overviewData?.heading_two?.heading_two_line_2 || "sharper insights"}{" "}
                </span>
                {overviewData?.heading_two?.heading_two_line_3 || "and"}{" "}
                <span className="font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] xl:text-[3.4rem]">
                  {overviewData?.heading_two?.heading_two_line_4 || "extraordinary outcomes"}
                </span>
              </h2>

              <div
                className="flex gap-3 max-sm:justify-center"
                data-aos="slide-down"
                data-aos-delay="2000"
              >
                <div className="mt-4 flex flex-wrap gap-2 relative">
                  <Link href="/contact" className="group btn btn-primary2">
                    Get In Touch
                    <span className="btn-primary2-icon">
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OverviewBanner;
