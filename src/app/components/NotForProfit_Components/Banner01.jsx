import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

export default function Banner() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in NFP HeroBanner:", error);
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
    (page) => page.id === "5"
  ) || pageContents?.data?.find(
    (page) => page.id === "5" || page.page_path === "/industries/not-for-profits/" || page.page_name === "Not For Profits"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/NFPPic1.webp";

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
        <div className="flex flex-wrap mx-[-15px] 
      md:min-h-[40rem] 
      max-md:min-h-[38rem] 
      max-sm:min-h-[38rem] 
      h-100 min-h-[38rem] pb-8 
      max-sm:flex-col 
      justify-end"
        >
          {/* Left Content */}
          <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex justify-center flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {pageData?.heading_one?.heading_one_line_1 || "Making an"}{" "}
              <span className="font-semibold">{pageData?.heading_one?.heading_one_line_2 || "impact"}</span>{" "}
              {pageData?.heading_one?.heading_one_line_3 || "and a"}{" "}
              <span className="font-semibold">{pageData?.heading_one?.heading_one_line_4 || "difference"}</span><br className="max-sm:hidden" />
              {pageData?.heading_one?.heading_one_line_5 || "one step at a time. With a singular focus on"}<br className="max-sm:hidden" />
              <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_100%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[100%] after:h-[0.5em] after:-translate-x-2/4 after:left-2/4 font-semibold">
                {pageData?.heading_one?.heading_one_line_6 || "people"}
              </span>
            </h2>

            <div
              className="flex gap-3 max-sm:justify-center"
              data-aos="fade-down"
              data-aos-delay="600"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="#howwecan" className="group btn btn-primary1">
                  Read More
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex items-end !px-[15px] max-w-full text-left h-100 max-sm:items-center max-sm:text-center flex-col lg:flex-row justify-end">
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-normal !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {pageData?.heading_two?.heading_two_line_1 || "Enriching the social"}{" "}
              <br className="max-sm:hidden" />
              {pageData?.heading_two?.heading_two_line_2 || "fabric with your"}{" "}
              <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_100%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[100%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4 font-semibold">
                &nbsp;{pageData?.heading_two?.heading_two_line_3 || "mission"}
              </span>
            </h2>

            <div
              className="flex gap-3 max-sm:justify-center"
              data-aos="fade-down"
              data-aos-delay="600"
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
  );
}
