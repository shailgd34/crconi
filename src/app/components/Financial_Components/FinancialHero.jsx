import Link from "next/link";
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

export default function FinancialHero() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPageContents = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (error) {
        console.error("Error loading page contents in Financial HeroBanner:", error);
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
    (page) => page.id === "3"
  ) || pageContents?.data?.find(
    (page) => page.id === "3" || page.page_path === "/industries/financial-services/" || page.page_name === "Financial Services"
  );

  const heroBgUrl = pageData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${pageData.hero_image.path}`
    : "/assets/images/bg/FSHero.webp";

  const headingText = pageData?.heading_one?.heading_one_line_1 || "We bring a contemporary approach to understanding and fulfilling the needs of our Banking and Financial Services clients.";
  const hasHighlight = headingText.includes("contemporary approach");
  const headingParts = hasHighlight ? headingText.split("contemporary approach") : [headingText, ""];

  return (
    <section
      className="wrapper image-wrapper bg-cover bg-image bg-[rgba(246,247,249,1)] bg-[center_center] bg-no-repeat bg-scroll relative z-0 md:min-h-[40rem] max-md:min-h-[32rem]"
      style={{ backgroundImage: `url(${heroBgUrl})` }}
    >
      <div className="container pt-40 pb-20 sm:!pt-52 xxl:!py-40">
        <div className="flex flex-wrap mx-[-15px]">
          <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-5/12 w-full flex-[0_0_auto] !px-[15px] max-w-full max-sm:!text-center text-left">
            {/* Optional Left Column */}
          </div>

          <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 sm:w-6/12 xxl:w-5/12 w-full flex-[0_0_auto] !px-[15px] max-w-full max-sm:!text-center text-left">
            {/* Heading - Slide Down First */}
            <h2
              className="xl:!text-[2.4rem] !text-[calc(1.05rem_+_1.2vw)] text-white font-semibold !leading-[1.5] !tracking-[-0.035em] !mb-4 !mt-0 xl:!mt-5 lg:!mt-5 xl:!pr-5 xxl:!pr-0"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {hasHighlight ? (
                <>
                  {headingParts[0]}
                  <span className="underline-3 style-3 yellow !relative z-[1] after:content-[''] after:absolute after:z-[-1] after:block after:[background-size:100%_140%] after:bg-no-repeat after:bg-bottom after:bottom-[-0.3em] after:w-[150%] after:h-[0.3em] after:-translate-x-2/4 after:left-2/4">
                    contemporary approach
                  </span>
                  {headingParts[1]}
                </>
              ) : (
                headingText
              )}
            </h2>

            {/* Buttons - Slide Down Later */}
            <div
              className="flex gap-3"
              data-aos="fade-down"
              data-aos-delay="600"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="#financebtn" className="group btn btn-primary1">
                  Read More
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/contact" className="group btn btn-secondary1">
                  Get In Touch
                  <span className="btn-secondary1-icon">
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
