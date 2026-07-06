import Counter from "../common/Counter";
import React from "react";

export default function FactSection() {
  return (
    <>
    <section className="relative wrapper !bg-[#edf2fc] angled lower-start">
      <div className="container py-[4.5rem] xl:!py-24 lg:!py-24 md:!py-24">
        <div className="flex flex-wrap mx-[-15px] !mb-10">
          <div className="xl:w-12/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto">
          <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem] pb-5 text-center">Workforce and Organisation Design - What we’re seeing</h3>
            <div className="flex flex-wrap mx-[-15px] items-center counter-wrapper  !text-center">
              
              <div className="xl:w-1/4 lg:w-1/4 md:w-1/4 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/woicon1.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  +<Counter max={62} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  Top-line productivity growth

                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/4 lg:w-1/4 md:w-1/4 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/woicon2.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  +<Counter max={45} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  Decision effectiveness
                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/4 lg:w-1/4 md:w-1/4 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/woicon3.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={84} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  of leaders cited talent shortage
as their #1 challenge
                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/4 lg:w-1/4 md:w-1/4 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/woicon4.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={100} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  of certain industries (eg Healthcare) need to incorporate
                  explainable AI (XAI).
                </p>
              </div>
              {/*/column */}
            </div>
            {/*/.row */}
          </div>
          {/* /column */}
        </div>
        {/* /.row */}
      </div>
      {/* /.container */}
      <div
    className="absolute bottom-0 left-0 w-full h-60 bg-white"
    style={{ clipPath: "polygon(0 100%, 100% 85%, 100% 100%, 0% 100%)" }}
  />
    </section>
    

    </>
  );
}
