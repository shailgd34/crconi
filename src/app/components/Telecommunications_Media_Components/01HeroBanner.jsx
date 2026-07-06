import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import TypeWriter from "../common/TypeWriter";
import { fetchPageContents } from "@/services/api/pageContent";

export default function BannerTM() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in Telecom HeroBanner:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadPageContents();

    AOS.init({
      once: true,
      duration: 800,
    });
    AOS.refresh();
  }, []);

  const pageData = pageContents?.data?.find(
    (page) => page.id === "7"
  ) || pageContents?.data?.find(
    (page) => page.id === "7" || page.page_path === "/industries/telecommunications-and-media/" || page.page_name === "Telecommunications & Media"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/Pic1.webp";

  const typewriterStrings = [
    pageData?.heading_one?.heading_one_line_2 || "sustainable AI led capabilities",
    pageData?.heading_one?.heading_one_line_3 || "impactful digital transformations",
    pageData?.heading_one?.heading_one_line_4 || "innovative and engaging user experiences",
    pageData?.heading_one?.heading_one_line_5 || "compelling cyber and cloud solutions.",
  ];

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-top bg-no-repeat relative z-0 
    md:min-h-[40rem] 
    max-md:min-h-[38rem] 
    max-sm:min-h-[42rem] 
    before:absolute before:inset-0 before:bg-black before:opacity-30"
      style={{ backgroundImage: `url(${heroBgUrl})` }}
    >
      <div className="container max-sm:pt-12 pt-0">
        <div
          className="flex flex-wrap mx-[-15px] 
      md:min-h-[40rem] 
      max-md:min-h-[38rem] 
      max-sm:min-h-[38rem] 
      h-100 min-h-[38rem] pb-8 
      max-sm:flex-col 
      justify-center"
        >
          {/* Left Content */}
          <div className="xl:w-5/12 lg:w-5/12 md:w-5/12 sm:w-4/12 xxl:w-5/12 w-full flex justify-end flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6"></div>

          {/* Right Content */}
          <div
            className="xl:w-7/12 lg:w-7/12 md:w-7/12 sm:w-8/12 xxl:w-7/12 w-full flex items-baseline !px-[15px] max-w-full text-left h-100 max-sm:items-center max-sm:text-center flex-col justify-center"
           
          >
            <h2 className="xl:!text-[3rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-medium !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0">
              <span className="!relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:40%_100%] after:bg-no-repeat after:bg-bottom-right after:bottom-[-0.3em] after:w-[100%] after:h-[0.5em] after:-translate-x-4/4 after:left-[60%] font-bold">
                {pageData?.heading_one?.heading_one_line_1 || "Reinvent and deliver"}
              </span>{" "}
              <br  />{" "}
              <span
                className="typer !text-white whitespace-wrap lg:whitespace-nowrap relative z-10"
                data-delay={100}
                data-words=""
              >
                <TypeWriter
                  strings={typewriterStrings}
                />
              </span>
              <span className="cursor !text-[#54a8c7]" data-owner="typer" />
            </h2>
            <div className="flex gap-3 max-sm:justify-center w-full justify-end">
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="#howcan" className="group btn btn-primary1">
                  Read More
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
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
  );
}
