import React from "react";
import Image from "next/image";
import { listFeatures7 } from "../data/features";

export default function AboutFinance() {
  return (
    <section className="wrapper">
      <div className="container py-16">
       
        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-70px] items-center !mb-10 xl:!mb-16 lg:!mb-16 md:!mb-16">
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] max-w-full !mt-[70px] section-title10">
          <h5 className="lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate">Why it matters</h5>
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Ensure a resilient, sustainable and
future focused Financial and Risk Management culture.
            </h3>
            
              <p className="mb-4 text-normal font-[18px] text-gray-950">
              Our unique approach combines a holistic view of
your organisations frameworks, technology, data, processes and people
to give you insights into your risk landscape and financial systems. By
leveraging leading tools and methods, we empower you to deliver on
your strategy in a lean and impactful manner.
            </p>
            
            <div className="flex flex-wrap mx-[-15px] !mt-[-15px]">
              <div className="xl:w-12/12 w-full flex-[0_0_auto] !mt-[15px] !px-[15px] max-w-full">
                <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                  {listFeatures7.map((elm, i) => (
                    <li key={i} className="relative  !mt-3 flex items-start gap-3">
                      <span>
                       <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3" />

                      </span>
                      <span className="text-normal font-normal">{elm}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/*/column */}
              

              {/*/column */}
            </div>
            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] max-w-full !mt-[70px] !relative">
            
            <div className="flex flex-wrap mx-[-12.5px] !mt-[-25px] items-center">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full">
                <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] lg:mx-[-12.5px] md:mx-[-12.5px] !mt-[-25px]">
                  <div className="w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px] ">
                    <figure className="rounded-[0.4rem] w-full image-overlay-hover relative overflow-hidden">
                      <img
                        className="!rounded-[0.4rem] w-full "
                        alt="image"
                        src="/assets/images/all-images/finpic2.webp"
                        width={240}
                        height={245}
                      />
                    </figure>
                  </div>
                  {/*/column */}
                  <div className="w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px]">
                    <figure className="rounded-[0.4rem] w-full image-overlay-hover relative overflow-hidden">
                      <img
                        className="!rounded-[0.4rem] w-full"
                        alt="image"
                        src="/assets/images/all-images/finpic3.webp"
                        width={290}
                        height={225}
                      />
                    </figure>
                  </div>
                  {/*/column */}
                </div>
                {/*/.row */}
              </div>
              {/*/column */}
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px]">
                <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] lg:mx-[-12.5px] md:mx-[-12.5px] !mt-[-25px]">
                    <div className=" w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px]">
                    <figure className="rounded-[0.4rem] w-full image-overlay-hover relative overflow-hidden">
                      <img
                        className="!rounded-[0.4rem] w-full"
                        alt="image"
                        src="/assets/images/all-images/finpic4.webp"
                        width={290}
                        height={225}
                      />
                    </figure>
                  </div>
                  <div className=" w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px]">
                    <figure className="!rounded-[.4rem]  relative">
                  <video
                    className="w-full h-auto"
                    src="/assets/videos/finvideo.mp4"
                    width={625}
                    height={590}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </figure>
                  </div>
                  {/*/column */}
                  
                  {/*/column */}
                </div>
              </div>
              {/*/column */}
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
