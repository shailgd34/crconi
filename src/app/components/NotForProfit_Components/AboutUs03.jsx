import React from "react";

export default function AboutUsSection() {
  return (
    <section className="about-us bg-white py-8 lg:pt-20 pt-12">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px] max-sm:!mt-[-50px] !mt-[-80px] items-center">

          {/* Left Column (Images) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full !mt-[80px]">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] !mt-[-25px]">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/Pic 2.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic 2.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !self-end !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden text-center flex justify-center">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/Pic 3.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic 3.webp"
                    width={293}
                    height={235}
                  />
                </figure>
              </div>

              <div className="w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="!rounded-[.4rem] xl:!mx-5 image-overlay-hover relative overflow-hidden flex justify-center">
                  <img
                    className="!rounded-[.4rem] w-full"
                    srcSet="/assets/images/all-images/Pic 4.webp"
                    alt="img"
                    src="/assets/images/all-images/Pic 4.webp"
                    width={560}
                    height={285}
                  />
                </figure>
              </div>
            </div>
          </div>

          {/* Right Column (Text) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title8 pl-2 lg:pl-8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              What change looks like
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Social Impact in the age of Artificial Intelligence
            </h3>

            <p className="!mb-6 text-[18px]">
              We believe that organisations in the social sector are
              crucial to solving many societal and economic
              challenges impacting the life and well-being of people
              around the world. We support them by providings

              contemporary solutions from advisory through on the ground delivery of actions that have lasting impact.
            </p>
            <div className="flex flex-wrap mx-[-15px] !mt-[-15px] xl:mx-[-20px]">
              <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] xl:!px-[20px] !px-[15px] max-w-full">
                <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                  <li className="relative flex gap-3 items-start text-[18px]">
                    <span className="">
                      <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i>
                    </span>
                    <span>
                      Scaling your operations to meet strategic demands.
                    </span>
                  </li>
                  <li className="relative  !mt-3 flex gap-3 items-center text-[18px]">
                    <span>
                      <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i>
                    </span>
                    <span>
                      Accelerating social impact through creative offerings.
                    </span>
                  </li>
                </ul>
              </div>
              {/*/column */}
              <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] xl:!px-[20px] !px-[15px] max-w-full">
                <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                  <li className="relative !pl-[0rem] lg:!pl-[1.25rem] flex gap-3 items-start text-[18px] ">
                    <span>
                      <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i>
                    </span>
                    <span>Achieving long term growth and financial
                      sustainability.</span>
                  </li>
                  <li className="relative !pl-[0rem] lg:!pl-[1.25rem] !mt-3 flex gap-3 items-center text-[18px]">
                    <span>
                      <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i>
                    </span>
                    <span>Optimise organisational structures and governance
                      models.</span>
                  </li>
                </ul>
              </div>
              {/*/column */}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
