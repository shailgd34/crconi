import React from "react";
import Link from "next/link";
import { features, govtFederalandStateFeatures } from "../data/services";



export default function StickySection() {
  return (
    <>
      <section
        className="wrapper bg-contain bg-no-repeat bg-left bg-white  overflow-visible "
        id="howwecan"
      >
        <div className="container pb-10">
          <div className="flex flex-wrap mx-[-15px] items-start justify-between">
            <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !ml-auto !mt-[50px] section-title8">
              <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                What it means for you
              </h5>

              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                Address your key challenges – Accelerate the trajectory between purpose and impact
              </h3>
              <div className="grid gap-8 p-4 lg:p-0">
                {govtFederalandStateFeatures.slice(0, 6).map((item, index) => (
                  <div
                    key={index}
                    className="card !mb-0"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <div className="card-body flex flex-col lg:flex-row items-start p-[20px] lg:p-[40px] gap-6">
                      <div className="shrink-0">{item.svg}</div>
                      <div>
                        <h3 className="!text-[1.5rem] !mb-2 font-semibold">
                          {item.title}
                        </h3>
                        <p className="!mb-0 font-normal text-lg">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* /column */}
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] max-w-full relative lg:sticky top:0 lg:top-36 pb-0 mt-[20px] lg:mt-[100px] section-title8 pl:0 lg:pl:8 pr-4 z-10 bg-white">
              <figure className="overflow-hidden">
                <video
                  className="w-full h-auto rounded-lg"
                  src="/assets/videos/Melbourne sunset.mp4"
                  width={625}
                  height={590}
                  controls={false}
                  muted
                  playsInline
                  autoPlay
                  loop
                />
              </figure>
            </div>

            {/* /column */}

          </div>
          {/* /.row */}
        </div>
        {/* /.container */}
      </section>
    </>
  );
}