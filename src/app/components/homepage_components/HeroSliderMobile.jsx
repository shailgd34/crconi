"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { animateTextAnimeStyle3 } from "@/lib/animations/textAnimeStyle3";
export default function HeroSliderMobile({ pageContents, isLoading }) {
  useEffect(() => {
    if (!isLoading) {
      if (typeof window !== "undefined") {
        const timer = setTimeout(() => {
          animateTextAnimeStyle3();
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [isLoading, pageContents]);

  const homeData = pageContents?.data?.find(
    (page) => page.id === "2"
  ) || pageContents?.data?.find(
    (page) => page.id === "2" || page.page_path === "/" || page.page_name === "Home Page"
  );

  const headingOneHtml = homeData
    ? `${homeData.heading_one?.heading_one_line_1 || ""} <span class="font-bold">${homeData.heading_one?.heading_one_line_2 || ""}</span> ${homeData.heading_one?.heading_one_line_3 || ""}<br />${homeData.heading_one?.heading_one_line_4 || "We"} <span class="font-bold">${homeData.heading_one?.heading_one_line_5 || "solve"}</span> ${homeData.heading_one?.heading_one_line_6 || "challenges"}<br />${homeData.heading_two?.heading_two_line_1 || "We"} <span class="font-bold">${homeData.heading_two?.heading_two_line_2 || "create"}</span> ${homeData.heading_two?.heading_two_line_3 || "enduring value"}`
    : `We <span class="font-bold">simplify</span> complexity<br />We <span class="font-bold">solve</span> challenges<br />We <span class="font-bold">create</span> enduring value`;

  const headingTwoHtml = homeData?.heading_two?.heading_two_line_4 || "We are Crconi Digital";

  const heroBgUrl = homeData?.hero_image?.path
    ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://crconidigital.com/backend/"}${homeData.hero_image.path}`
    : "/assets/images/bg/herobg.webp";

  return (
    <div className="relative">
      <section 
        className="hero-section relative bg-no-repeat bg-cover py-[150px] min-h-[75vh] overflow-hidden"
        style={{ backgroundImage: `url(${heroBgUrl})` }}
      >
        {/* Decorative element 1 */}
        <img
          src="/assets/images/elements/elements1.png"
          alt="element"
          width={150}
          height={150}
          className="absolute animate-animation-vertical1"
          priority="true"
        />

        <div className="container px-3">
          <div className="grid lg:grid-cols-2 lg:gap-4 gap-14 items-center">
            {/* hero-content */}
            <div className="relative">
              <h2 
                className="text-anime-style-3 xl:text-5xl md:text-4xl text-3xl !leading-tight text-white mb-4 font-light"
                dangerouslySetInnerHTML={{ __html: headingOneHtml }}
              />

              <div className="mt-8 flex flex-wrap gap-4 relative">
                <Link href="/contact" className="group btn btn-primary1">
                  See How
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>

              <img
                src="/assets/images/elements/elements3.png"
                alt="element"
                width={120}
                height={120}
                className="sm:block hidden rotate-180 invert brightness-0 absolute -left-12"
              />
            </div>

            {/* hero image + elements */}
            <div className="relative lg:-end-4">
              <div className="bg-no-repeat bg-contain bg-center">
                <h2 
                  className="text-anime-style-3-second xl:text-7xl md:text-6xl text-4xl !leading-tight text-white mb-4 font-bold"
                  dangerouslySetInnerHTML={{ __html: headingTwoHtml }}
                />

                {/* Decorative elements */}
                <img
                  src="/assets/images/elements/elements2.png"
                  alt="element"
                  width={100}
                  height={100}
                  className="absolute end-40 -top-24 -left-0 sm:block hidden invert brightness-0 rotate-[60deg]"
                />
                <img
                  src="/assets/images/elements/elements3.png"
                  alt="element"
                  width={100}
                  height={100}
                  className="sm:block hidden invert brightness-0 absolute left-60 top-16"
                />
                <img
                  src="/assets/images/icons/sound-icons1.svg"
                  alt="sound icon"
                  width={100}
                  height={100}
                  className="absolute -top-48 left-96 animate-animation-vertical1 sm:block hidden rotate-45"
                />
                <img
                  src="/assets/images/all-images/header-img4.png"
                  alt="author"
                  width={150}
                  height={150}
                  className="absolute start-44 -bottom-44 animate-animation-horizontal1 sm:block hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Fixed "Our Enduring" Section */}
      <section className="px-4 absolute z-10 bg-white/10 backdrop-blur-sm -bottom-96">
        <div className="">
          <div className="flex flex-col-reverse lg:flex-row items-center">
            {/* Text Block */}
            <div
              className="w-full lg:w-1/2 bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-xl shadow-xl text-white"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <p 
                className="text-xl md:text-2xl lg:text-3xl font-light text-center lg:text-left leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: homeData?.page_content || `Our enduring commitment and passion are centred on delivering value to you and your organisation.
<br />
We achieve this by applying our deep expertise, to realise your vision.`
                }}
              />

              <div className="mt-6 flex justify-center lg:justify-end">
                <Link href="/contact" className="group btn btn-primary1">
                  Get Started
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>

            {/* Image Block */}
            <div className="w-full lg:w-1/2 relative h-[210px] md:h-[400px]">
              <img
                src="/assets/images/all-images/LandingPagePic2.webp"
                alt="Analytics Dashboard"

                className="object-cover object-center"

              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
