"use client";

import Image from "next/image";
import Link from "next/link";

export default function Team() {
  return (
    <section className="wrapper bg-[rgba(246,247,249,1)] ">
      <div className="container pt-20 xl:pt-28 lg:pt-28 md:pt-28">
        <div className="flex flex-wrap mx-[-15px]">
          <div className="xl:w-9/12 xxl:w-8/12 w-full flex-[0_0_auto] px-[15px] max-w-full mx-auto text-center">
            <h2 className="text-[18px] uppercase text-[#000f2b] mb-3 leading-[1.35] tracking-[0.02rem]">
              Our Commitments
            </h2>

            <h3 className="xl:text-[2rem] leading-[1.2] text-[calc(1.325rem_+_0.9vw)] font-semibold lg:px-32 xl:px-14 xxl:px-20 mb-6">
              Bold Ideas, Extraordinary People, Enduring Results.
            </h3>

            <p className="mb-8 lg:px-10 xl:px-0 text-[18px]">
              We co-partner with you to execute the art of the possible, through
              your unharnessed potential. Get in touch to see how you can turn
              your ambitious goals into tangible results, faster, while ensuring
              your people and capabilities are ready for the challenges that lie
              ahead.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 relative justify-center">
              <Link href="/contact" className="group btn btn-primary1">
                Contact Us
                <span className="btn-primary1-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Background Image */}
      <figure className="m-0 p-0 relative w-full h-[400px] lg:h-[600px] mt-12 overflow-hidden">
        <img
          src="/assets/images/all-images/abpic6.webp"
          alt="Our Team Background"
          className="object-cover w-full  mix-blend-multiply h-[600px]"
        />
      </figure>
      <div className="flex flex-wrap mx-[-15px] gradient-8 min-h-28 lg:min-h-48 bg-lines">
      
      {/* /column */}
    </div>
      
    </section>
  );
}
