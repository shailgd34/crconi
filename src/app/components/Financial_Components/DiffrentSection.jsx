import React from "react";
import Link from "next/link";
import ProgressCircle from "../common/ProgressBar";
import { listFeatures } from "../data/features";
export default function DiffrentSection() {
  return (
    <section className="wrapper">
      <div className="container pb-[0rem]">
        <div className="flex flex-wrap  items-center">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full xl:!ml-[8.33333333%] lg:!ml-[8.33333333%] xl:!order-2 lg:!order-2 !relative">
            <figure className="overflow-hidden">
              <video
                className="w-full h-auto "
                src="/assets/videos/expertisevideo.mp4"
                width={625}
                height={590}
                controls={false}
                autoPlay
                loop
              />
            </figure>
            <div
              className="card !shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] !absolute xl:block lg:block md:block max-sm:!hidden z-10 bg-white rounded-lg"
              style={{ top: "15%", left: "-7%" }}
            >
              <div className="card-body py-4 px-5">
                <div className="flex flex-row items-center gap-3">
                  <div>
                    <img
                      src="/assets/images/all-images/AIdisruption.webp"
                      alt=""
                      className="w-12"
                    />
                  </div>
                  <div>
                    <h2 className="!text-[2.25rem] counter !leading-[1.4] font-semibold !mb-0 whitespace-nowrap">
                      $2.5B+
                    </h2>
                    <p className="!text-[1.2rem] leading-normal !mb-0 whitespace-nowrap ">
                      AI Disruption
                    </p>
                  </div>
                </div>
              </div>
              {/*/.card-body */}
            </div>
            {/*/.card */}
            <div
              className="card !shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] !absolute !text-center xl:block lg:block md:block max-sm:!hidden bg-white rounded-lg"
              style={{ bottom: "10%", left: "-10%" }}
            >
              <div className="card-body p-6">
                <div className="progressbar semi-circle fuchsia !relative !mb-3 !m-[0_auto_1rem] !w-[8.5rem] !h-[4.25rem]">
                  <ProgressCircle max={80} />
                </div>
                <h4 className="!text-[1.2rem] leading-normal !mb-0 whitespace-nowrap">
                  Time Saved
                </h4>
              </div>
              {/*/.card-body */}
            </div>
            {/*/.card */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] xl:!px-[20px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full !mt-[50px] section-title8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Why it matters
            </h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Optimised workflows, enhanced data integrity, simplified decision
              making and transformed banking operations. Get ready to meet the
              future of financial services powered by Gen AI.
            </h3>
            <p className="!mb-6 text-[16px] lg:text-[18px] font-normal text-gray-950">
              Customers in the Digital and AI age seek personalised service,
              data at their fingertips and the latest innovative product
              offerings. Make it happen quicker with tighter systems
              integration, less complexity and lower costs. We can assist with,
            </p>
            <ul className="pl-0 list-none bullet-bg bullet-soft-primary">
              {listFeatures.map((elm, i) => (
                <li key={i} className="relative  !mt-3 flex items-center gap-2">
                  <span>
                    <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3" />
                  </span>
                  <span className="text-[16px] lg:text-[18px] font-normal">{elm}</span>
                </li>
              ))}
            </ul>
          </div>
          {/*/column */}
        </div>
        {/*/.row */}
        <div className="flex flex-wrap mx-[-7.5px] !mt-[50px] !mb-[4rem] xl:!mb-[4rem] lg:!mb-[4rem] md:!mb-[4rem] items-center">
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] px-[7.5px] !mt-[50px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden rounded-lg">
              <img
                className="w-full rounded-lg pr-0"
                srcSet="/assets/images/all-images/Pic28.webp"
                alt="img"
                src="/assets/images/all-images/Pic28.webp"
                width={800}
                height={925}
              />
            </figure>
          </div>
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] !mt-[50px] max-w-full pl-4 section-title8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Contact us
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Achieve sustained growth, performance and increased resiliency to
headwinds. Ask us how.
            </h3>
            <p className="!mb-7 text-[16px] lg:text-[18px] font-normal text-gray-950">
              Financial Services firms are facing a multi pronged challenge with neo banks,
fintechs, ledger based payment types and Gen AI. We simplify the complexity and
bring focus back to your core strategy and how to best achieve its stated goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 relative">
              <Link href="/contact" className="group btn btn-primary1">
                Get In Touch
                <span className="btn-primary1-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
            {/*/.row */}
          </div>
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
