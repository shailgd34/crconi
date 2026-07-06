import React from "react";
import Link from "next/link";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const VideoSection = () => {
  return (
    <section className="pb-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center">
          {/* Contact Info and Form Card */}
          <div className="w-full lg:w-10/12 -mt-40 mb-24 bg-white shadow-lg rounded-lg">
            <div className="flex flex-wrap">
              {/* Image Section */}
              <div className="relative w-full lg:w-6/12 rounded-t-lg lg:rounded-l-lg lg:rounded-r-none min-h-[25rem] hidden md:block overflow-hidden">
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  src="/assets/videos/ContactUs.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>

              {/* "Let's Talk" Section */}
              <div className="w-full lg:w-6/12 p-10 md:p-12 lg:p-16">
                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-3 text-gray-800">
                  Let's Connect
                </h2>
                <p className="text-[20px] font-regular leading-[1.25em] mb-4 text-gray-600 ">
                  Explore the possibilities and validate the strength of your
                  aspirations. Let us provide you with insights that strengthen
                  your vision and lead to undeniable results.
                </p>
                <p className="text-[20px] font-regular leading-[1.25em] mb-4 text-gray-600">
                  We work with bold leaders that define the future and leave a
                  lasting legacy. To stay ahead in a rapidly changing world, you
                  need a partner that shares your vision and assists in
                  transforming your business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
