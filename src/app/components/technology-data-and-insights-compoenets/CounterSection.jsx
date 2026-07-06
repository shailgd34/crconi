import Counter from "../common/Counter";
import React from "react";

export default function CounterSection() {
  return (
    <>
    <section className="wrapper relative">
      <div className="container py-[4.5rem] xl:!py-24 lg:!py-24 md:!py-24">
        <div className="flex flex-wrap mx-[-15px] !mb-10">
          <div className="xl:w-12/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto">
            <div className="flex flex-wrap mx-[-15px] items-center counter-wrapper !mt-[-30px] !text-center">
              <div className="xl:w-1/5 lg:w-1/5 md:w-1/5 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/tdicon1.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={90} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  of companies have engaged in, or plan to engage in digital
                  initiatives, like automation.
                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/5 lg:w-1/5 md:w-1/5 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/tdicon2.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={65} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  of companies expect their IT budgets to steadity increase between FY25-30.

                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/5 lg:w-1/5 md:w-1/5 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/tdicon3.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={3} />x
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  faster decision making is observed in organisations with democratised analytics.
                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/5 lg:w-1/5 md:w-1/5 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/tdicon4.svg"
                  className="w-16 h-16 mb-6 hover:-translate-y-1.5 transition-all duration-[400ms] mx-auto"
                />
                <h3 className="counter xl:!text-[2.5rem] !text-[calc(1.325rem_+_0.9vw)] font-bold !tracking-[normal] !leading-none !mb-2">
                  <Counter max={84} />%
                </h3>
                <p className="text-[18px] font-medium !mb-0">
                  of companies respond that Gen AI data ownership and sovereignty has not been codified transparently.
                </p>
              </div>
              {/*/column */}
              <div className="xl:w-1/5 lg:w-1/5 md:w-1/5 w-full flex-[0_0_auto] !px-[15px] max-w-full !mt-[30px]">
                <img
                  src="/assets/images/all-images/tdicon5.svg"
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
