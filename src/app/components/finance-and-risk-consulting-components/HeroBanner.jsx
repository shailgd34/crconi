import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import TypeWriter from "../common/TypeWriter";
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
        console.error("Error loading page contents in Finance HeroBanner:", error);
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
    (page) => page.id === "11"
  ) || pageContents?.data?.find(
    (page) => page.id === "11" || page.page_path === "/capabilities/finance-and-risk-consulting/" || page.page_name === "Finance and Risk Consulting"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/finpic1.webp";

  const typewriterStrings = [
    pageData?.heading_one?.heading_one_line_2 || "unmatched expertise.",
    pageData?.heading_one?.heading_one_line_3 || "AI integrated finance functions.",
    pageData?.heading_one?.heading_one_line_4 || "tailored GRC solutions.",
    pageData?.heading_one?.heading_one_line_5 || "ROI at scale with AI.",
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
            max-sm:min-h-[28rem] 
            h-100 min-h-[38rem] pb-8 
            justify-center sm:justify-center
             max-sm:items-center max-sm:gap-8"
        >
          {/* Left Content */}
          <div className="xl:w-12/12 lg:w-12/12 md:w-12/12 sm:w-12/12 xxl:w-12/12 w-full flex justify-center flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6 mt-28 lg:mt-52">
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-in"
              data-aos-delay="0"
            >
              {pageData?.heading_one?.heading_one_line_1 || "Provide"}{" "}
              <span
                className="typer !text-white whitespace-wrap lg:whitespace-nowrap relative z-10 font-bold"
                data-delay={100}
                data-words=""
              >
                <TypeWriter
                  strings={typewriterStrings}
                />
              </span>
            </h2>

            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-in"
              data-aos-delay="0"
            >
              <span className="font-bold">{pageData?.heading_two?.heading_two_line_1 || "Minimise"}</span>{" "}
              {pageData?.heading_two?.heading_two_line_2 || "disruptions, maximise"}{" "}
              <span className="font-bold">{pageData?.heading_two?.heading_two_line_3 || "impact,"}</span>{" "}
              {pageData?.heading_two?.heading_two_line_4 || "deliver"}{" "}
              <span className="font-bold">{pageData?.heading_two?.heading_two_line_5 || "value"}</span>
            </h2>
          </div>

          {/* Right Content */}
          <div className="xl:w-12/12 lg:w-12/12 md:w-12/12 sm:w-12/12 xxl:w-12/12 w-full flex items-end !px-[15px] max-w-full text-left h-100 flex-col lg:flex-row justify-center max-sm:items-center max-sm:text-center">
            <div
              className="flex gap:4 lg:gap-32 max-sm:justify-center relative mb-6"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="#howcanfirst" className="group btn btn-primary1">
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
