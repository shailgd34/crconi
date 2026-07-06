import React from "react";
import Link from "next/link";
import { ThinkingDns } from "../data/services";



export default function StickySection() {
  return (
    <>
      <section
        className="wrapper bg-contain bg-no-repeat bg-left bg-white  overflow-visible "
        id="howwecanhelp"
      >
        <div className="container pb-20">
          <div className="flex flex-wrap mx-[-15px] items-start justify-between">
            
            {/* /column */}
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] max-w-full relative lg:sticky top:0 lg:top-36 pb-0 mt-[20px] lg:mt-[100px] section-title8 pl:0 lg:pl:8 pr-4 z-10 bg-white section-title8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              How we can help
            </h5>
              <h4 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">By applying sharper insights and having smarter conversations, we cut to the core of a challenge. </h4>
              <p className="!mb-3 text-[18px] font-normal text-gray-950">We apply our deep and varied expertise of providing outcomes across defence, federal government and national security, to achieve a lean, sustainable and rapid solution. We enhance this by utilising our skills across training, change management and integration and transition management to meet your stated goals.</p>

              <div
              className="flex gap-3 max-sm:justify-center"
              data-aos="slide-down"
              data-aos-delay="2000"
            >
              <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/contact" className="group btn btn-primary1">
                  Get In Touch
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
            </div>
            <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !ml-auto !mt-[50px] section-title8">
            
              <div className="grid gap-8 p-0 lg:p-0">
                {ThinkingDns.slice(0,6).map((item, index) => (
                  <div
                    key={index}
                    className="card !mb-0"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <div className="card-body flex flex-col lg:flex-row items-start p-[20px] lg:p-[40px] gap-6">
                      <img src={item.iconClass} alt="" className="w-16 h-16" />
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
            
          </div>
          {/* /.row */}
        </div>
        {/* /.container */}
      </section>
    </>
  );
}