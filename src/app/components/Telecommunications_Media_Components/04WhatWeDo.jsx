import React from "react";
import Link from "next/link";
import { Thinking02 } from "../data/services";

export default function ServicesSection() {
  return (
    <>
      <section
        className="wrapper bg-contain bg-no-repeat bg-left bg-white  overflow-visible "
        id="howcan"
      >
        <div className="container pb-10">
          <div className="flex flex-wrap items-start justify-start pr-[0%]">
            <div className="xl:w-12/12 lg:w-12/12 w-full flex-[0_0_auto] max-w-full pb-0 lg:pb-4 mt-[20px] lg:mt-[20px] section-title10  z-10 bg-white pr-0 lg:pr-44 ">
              <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                How we can help
              </h5>
              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                It is an exciting and challenging time in the telecommunications
                and media sector. You are experiencing change brought by new
                technologies and access to media, firsthand. Our expertise
                enables you to harness the immense power of new ways of working,
                while retaining some traditional models.
              </h3>
              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                Together, this offers a potent mix towards operational
                excellence.
              </h3>
            </div>

            {/* /column */}
            <div className="xl:w-12/12 lg:w-12/12 w-full flex-[0_0_auto] px-0 lg:px-[15px] max-w-full !ml-auto !mt-[50px]">
              <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-40px]">
                {Thinking02.map((item, index) => (
                  <div
                    key={index}
                    className="md:w-6/12 lg:w-4/12 xl:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mb-[40px]"
                  >
                    <div className="flex flex-start gap-4">
                      <div className="w-12 h-12 shrink-0 hover:-translate-y-1.5 transition-all duration-[400ms]">
                        <img
                          src={item.iconClass}
                          srcSet={item.iconClass}
                          alt="img"
                          width={500}
                          height={294}
                          className="w-full h-full object-contain object-center hover:-translate-y-1.5 transition-all duration-[400ms]"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[20px] mb-1">
                          {item.title}
                        </h4>
                        <p className="!mb-0 text-[16px] lg:text-[18px]">{item.description}</p>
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
