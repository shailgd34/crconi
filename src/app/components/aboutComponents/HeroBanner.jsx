"use client"

import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

export default function HeroBanner() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in About HeroBanner:", error);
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

  const pageData = pageContents?.data?.find(
    (page) => page.id === "15"
  ) || pageContents?.data?.find(
    (page) => page.id === "15" || page.page_path === "/about-us/" || page.page_name === "About Us Page"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/abpic1.webp";

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-center bg-no-repeat relative z-0 
    md:min-h-[30rem] 
    max-md:min-h-[30rem] 
    max-sm:min-h-[30rem] 
    before:absolute before:inset-0 before:bg-black before:opacity-30"
      style={{ backgroundImage: `url(${heroBgUrl})` }}
    >
      <div className="container max-sm:pt-12 pt-0 pb-12">
        <div
          className="flex flex-wrap mx-[-15px] 
      md:min-h-[30rem] 
      max-md:min-h-[30rem] 
      max-sm:min-h-[30rem] 
      h-100 min-h-[30rem] pb-8 
      max-sm:flex-col 
      justify-center items-end"
        >
          {/* Left Content */}
          <div className="xl:w-8/12 lg:w-8/12 md:w-8/12 sm:w-12/12 xxl:w-6/12 w-full flex justify-end flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
            <h2
              className="xl:!text-[3.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="-200"
              data-group="welcome"
            >
              {pageData?.heading_one?.heading_one_line_1 || "Turning"}{" "}
              <span className="font-extrabold">{pageData?.heading_one?.heading_one_line_2 || "ambition"}</span>{" "}
              {pageData?.heading_one?.heading_one_line_3 || "into"}{" "}
              <span className="font-extrabold">{pageData?.heading_one?.heading_one_line_4 || "action"}</span>
            </h2>
            <h2
              className="xl:!text-[3.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] xl:!pr-5 xxl:!pr-0 pl-0 lg:pl-24 "
              data-aos="fade-down"
              data-aos-delay="1100"
              data-group="welcome"
            >
              {pageData?.heading_two?.heading_two_line_1 || "and"}{" "}
              <span className="font-bold">{pageData?.heading_two?.heading_two_line_2 || "ideas"}</span>{" "}
              {pageData?.heading_two?.heading_two_line_3 || "into"}{" "}
              <span className="relative z-[2] whitespace-nowrap after:content-[''] after:block after:absolute after:w-[102.5%] after:h-[10%] after:left-[-1.5%] after:z-[-1] after:transition-all after:duration-[0.2s] after:ease-in-out after:!mt-0 font-extrabold after:rounded-[5rem] after:bottom-[0%] motion-reduce:after:transition-none after:bg-[#3f78e0] after:!bg-[linear-gradient(45deg,#08aeea_0,#2af598_100%)] mx-2">
                {pageData?.heading_two?.heading_two_line_4 || "outcomes"}
              </span>{" "}
              {pageData?.heading_two?.heading_two_line_5 || "that"}{" "}
              <span className="font-semibold">{pageData?.heading_two?.heading_two_line_6 || "matter"}</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
