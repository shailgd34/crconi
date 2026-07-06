import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

export default function BannerGFS() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in Govt HeroBanner:", error);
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
    (page) => page.id === "6"
  ) || pageContents?.data?.find(
    (page) => page.id === "6" || page.page_path === "/industries/govt-federal-and-state/" || page.page_name === "Government – Federal and State"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/gfspicture.webp";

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
      justify-center"
    >
      {/* Left Content */}
      <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex justify-end flex-col !px-[15px] max-w-full text-left items-baseline max-sm:items-center max-sm:text-center max-sm:mb-6">
        <h2
          className="xl:!text-[3rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-medium !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
          data-aos="zoom-in"
          data-aos-delay="500"
        >
          <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:50%_100%] after:bg-no-repeat after:bg-bottom-right after:bottom-[-0.3em] after:w-[100%] after:h-[0.5em] after:-translate-x-4/4 after:left-2/4 font-bold">
            {pageData?.heading_one?.heading_one_line_1 || "Achieve resilience"}
          </span>{" "}
          <br className="max-sm:hidden" />{pageData?.heading_one?.heading_one_line_2 || "through disruptions"}
        </h2>
      </div>

      {/* Right Content */}
      <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-6/12 w-full flex items-end !px-[15px] max-w-full text-left h-100 max-sm:items-center max-sm:text-center flex-col lg:flex-row justify-end">
        <h2
          className="xl:!text-[3rem] !text-[calc(1.5rem_+_1.2vw)] text-white font-medium !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
          data-aos="zoom-in"
          data-aos-delay="1700"
        >
          <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:40%_100%] after:bg-no-repeat after:bg-bottom-right after:bottom-[-0.3em] after:w-[100%] after:h-[0.5em] after:-translate-x-4/4 after:left-[60%] font-bold">
            {pageData?.heading_two?.heading_two_line_1 || "Provide value"}
          </span>{" "}
          <br className="max-sm:hidden" /> {pageData?.heading_two?.heading_two_line_2 || "to the community"}
        </h2>
      </div>

      <div className="xl:w-10/12 lg:w-10/12 md:w-10/12 sm:w-12/12 xxl:w-10/12 w-full flex items-center !px-[15px] max-w-full text-left h-100 max-sm:items-center max-sm:text-center flex-col lg:flex-row justify-between">
        <h2
          className="xl:!text-[3rem] !text-[calc(1.5rem_+_1.2vw)] font-medium text-white !leading-[1.4] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
          data-aos="zoom-in"
          data-aos-delay="1100"
        >
          <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:85%_100%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[50%] after:h-[0.3em] after:-translate-x-1/4 after:left-[7%] font-bold">
            {pageData?.heading_one?.heading_one_line_3 || "Accelerate your transition"}
          </span>{" "}
          <br className="max-sm:hidden" /> {pageData?.heading_one?.heading_one_line_4 || "to a highly efficient organisation"}
        </h2>

        <div
          className="flex gap-3 max-sm:justify-center"
          data-aos="zoom-in"
          data-aos-delay="1100"
        >
          <div className="mt-4 flex flex-wrap gap-2 relative">
            <Link href="#help-section" className="group btn btn-primary1">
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
