"use client";
import React, { useState } from "react";

export default function VideoSection() {
  return (
    <>
      <section
        className="wrapper image-wrapper bg-full bg-image bg-overlay bg-overlay-light-600 [background-size:cover] bg-[center_center] bg-no-repeat bg-scroll relative z-0 before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(255,255,255,.6)] pt-24 lg:pt-30 pb-20 lg:pb-30 mt-0 min-h-64 lg:min-h-96"
        style={{ backgroundImage: "url(/assets/images/bg/bg23.webp)" }}
      >
        <div className="container pb-0 relative z-10">
          <img
            src="/assets/images/all-images/doodle8.svg"
            className="h-20 absolute hidden lg:block"
            data-delay="1800"
            style={{ top: "0%", left: "-2%" }}
            alt=""
          />
          <div className="xl:w-10/12 lg:w-10/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full mx-auto justify-center text-center mb-10">
            <figure className="m-0 p-0 relative overflow-hidden rounded-lg ">
              <video
                className="w-full h-auto"
                src="/assets/videos/AboutUs.mp4"
                width={625}
                height={590}
                autoPlay
                loop
                muted
                playsInline
                controls
              />
            </figure>
          </div>

        </div>


      </section>

    </>
  );
}
