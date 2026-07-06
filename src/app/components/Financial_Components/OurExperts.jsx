import React from "react";
import Image from "next/image";
import { listFeatures2 } from "../data/features";

export default function OurExperts() {
  return (
    <section className="wrapper">
      <div className="container py-16">
        <p className="text-3xl font-extrabold text-center pb-8">
          Our expertise
        </p>
        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-70px] items-center !mb-10 xl:!mb-16 lg:!mb-16 md:!mb-16">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] max-w-full !mt-[70px] !relative">
            <div
              className="btn btn-circle btn-violet !text-white !bg-primary-indigo border-primary-indigo hover:text-white hover:bg-custom-color5 hover:!border-primary-indigo active:text-white active:bg-primary-indigo active:border-primary-indigo disabled:text-white disabled:bg-primary-indigo disabled:border-primary-indigo pointer-events-none !absolute counter-wrapper flex-col max-md:!hidden xl:!flex lg:!flex md:!flex !items-center !justify-center !text-[1rem] !leading-none !p-0 !rounded-[100%] z-[9]"
              style={{
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: 170,
                height: 170,
              }}
            >
              <h3 className="!text-white !mb-1 !mt-[-0.5rem] relative z-[3]">
                <span className="counter counter-lg !text-[calc(3.345rem_+_1.14vw)] !tracking-[normal] leading-none font-bold !mb-2 xl:!text-[3.5rem]">
                  20+
                </span>
              </h3>
              <p className="!text-1.0em]  text-white text-[1.2rem] font-semibold !mb-0">
                Years Experience
              </p>
            </div>
            <div className="flex flex-wrap mx-[-12.5px] !mt-[-25px] items-center">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] px-[12.5px] max-w-full">
                <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] lg:mx-[-12.5px] md:mx-[-12.5px] !mt-[-25px]">
                  <div className="w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px] ">
                    <figure className="rounded-[0.4rem] w-full image-overlay-hover relative overflow-hidden">
                      <img
                        className="!rounded-[0.4rem] w-full "
                        alt="image"
                        src="/assets/images/all-images/Pic2.webp"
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
                        src="/assets/images/all-images/Pic3.webp"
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
                        src="/assets/images/all-images/Pic4.webp"
                        width={290}
                        height={225}
                      />
                    </figure>
                  </div>
                  <div className=" w-full flex-[0_0_auto] px-[12.5px] max-w-full !mt-[25px]">
                    <figure className="rounded-[0.4rem] w-full image-overlay-hover relative overflow-hidden">
                      <img
                        className="!rounded-[0.4rem] w-full"
                        alt="image"
                        src="/assets/images/all-images/Pic5.webp"
                        width={240}
                        height={245}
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
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] max-w-full !mt-[70px]">
            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              The Financial Services Industry is going through a once in a
              generation change. A bold yet proven approach is needed to tackle
              today’s challenges.
            </h3>

            <p className="mb-4 font-normal text-gray-950 text-[16px] lg:text-[18px]">
              We have deep expertise across the full spectrum of strategic and
              operational considerations for banking and broader financial
              services. A paradigm shift is currently underway in how the
              financial services industry operates and more importantly, how
              they are defined. We show you how to innovate to stay ahead.
            </p>

            <div className="flex flex-wrap mx-[-15px] !mt-[-15px]">
              <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] !px-[15px] max-w-full">
                <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                  {listFeatures2.slice(0, 3).map((elm, i) => (
                    <li
                      key={i}
                      className="relative  !mt-3 flex items-start gap-3"
                    >
                      <span>
                        <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3" />
                      </span>
                      <span className="text-[16px] lg:text-[18px] font-normal">{elm}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/*/column */}
              <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] !px-[15px] max-w-full">
                <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                  {listFeatures2.slice(3).map((elm, i) => (
                    <li
                      key={i}
                      className="relative md:!pl-6 pl-0 !mt-3 flex items-start gap-2"
                    >
                      <span>
                        <i className="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3" />
                      </span>
                      <span className="text-normal font-normal">{elm}</span>
                    </li>
                  ))}
                </ul>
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
