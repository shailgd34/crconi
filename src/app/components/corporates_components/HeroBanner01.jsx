"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

export default function ComingSoon() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in Corporates HeroBanner:", error);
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
    (page) => page.id === "4"
  ) || pageContents?.data?.find(
    (page) => page.id === "4" || page.page_path === "/industries/corporates/" || page.page_name === "Corporates"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/Picture1.webp";

  const renderHeadingOne = () => {
    const line1 = pageData?.heading_one?.heading_one_line_1 || "Digital enablement";
    const line2 = pageData?.heading_one?.heading_one_line_2 || "is now a crucial enabler across the corporate landscape.";
    
    if (line1 === "Digital enablement" && line2 === "is now a crucial enabler across the corporate landscape.") {
      return (
        <>
          <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_110%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[150%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4 font-bold block">
            Digital enablement
          </span>{" "}
          is now a crucial <br className="max-sm:hidden" />
          enabler across the <br className="max-sm:hidden" />
          corporate landscape.
        </>
      );
    }

    return (
      <>
        <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_110%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[150%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4 font-bold block">
          {line1}
        </span>{" "}
        {line2}
      </>
    );
  };

  const renderHeadingTwo = () => {
    const line1 = pageData?.heading_two?.heading_two_line_1 || "It is a cornerstone in the transition to a contemporary and";
    const line2 = pageData?.heading_two?.heading_two_line_2 || "profitable organisation.";

    if (line1 === "It is a cornerstone in the transition to a contemporary and" && line2 === "profitable organisation.") {
      return (
        <>
          It is a cornerstone in the <br className="max-sm:hidden" />
          transition to a contemporary and <br className="max-sm:hidden" />
          <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_140%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[150%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4 font-bold block xl:inline xl:w-fit">
            profitable organisation.
          </span>
        </>
      );
    }

    return (
      <>
        {line1}{" "}
        <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_140%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[150%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4 font-bold block xl:inline xl:w-fit">
          {line2}
        </span>
      </>
    );
  };

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-center bg-no-repeat relative z-0 md:min-h-[40rem] max-md:min-h-[38rem] max-sm:min-h-[42rem] before:absolute before:inset-0 before:bg-black before:opacity-30"
      style={{ backgroundImage: `url(${heroBgUrl})` }}
    >
      <div className="container max-sm:pt-12 pt-0">
        <div className="flex flex-wrap mx-[-15px] md:min-h-[40rem] max-md:min-h-[38rem] max-sm:min-h-[38rem] h-100 min-h-[38rem] pb-8 max-sm:flex-col justify-end">
          {/* Left Content */}
          <div className="xl:w-5/12 lg:w-5/12 md:w-5/12 sm:w-5/12 xxl:w-5/12 w-full flex justify-center flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {renderHeadingOne()}
            </h2>

            <div
              className="flex gap-3 max-sm:justify-center"
              data-aos="fade-down"
              data-aos-delay="600"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="#howwe" className="group btn btn-primary1">
                  Read More
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="xl:w-7/12 lg:w-7/12 md:w-7/12 sm:w-7/12 xxl:w-6/12 w-full flex items-end !px-[15px] max-w-full text-left h-100 max-sm:items-center max-sm:text-center flex-col lg:flex-row justify-end">
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {renderHeadingTwo()}
            </h2>

            <div
              className="flex gap-3 max-sm:justify-center"
              data-aos="fade-down"
              data-aos-delay="600"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/contact/" className="group btn btn-primary2">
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

