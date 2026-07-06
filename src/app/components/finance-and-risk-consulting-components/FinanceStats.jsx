"use client";

import Counter from "../common/Counter";
import React from "react";

export default function FinanceStats() {
  return (
    <section
      className="bg-[center_center] bg-no-repeat !bg-scroll relative z-0 before:content-[''] before:block before:absolute before:z-[-1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(255,255,255,.5)] xxl:rounded-[.8rem] rounded-0 min-h-[370px] bg-full bg-image mb-5"
      style={{
        backgroundImage: "url(/assets/images/bg/bg22.png)",
      }}
    >
      <div className="container">
        <div className="">
          <div className="card-body py-[4.5rem] px-0 lg:px-16">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-50px] xl:!mt-0 lg:!mt-0 mb-20">
              <div className="xl:w-4/12 lg:w-4/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] !mt-[50px] xl:!mt-0 lg:!mt-0 max-w-full text-center lg:text-left xl:text-left section-title10">
                <h5 className="lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate">
                  Finance and Risk Consulting
                </h5>
                <h3 className="xl:!text-[2.4rem] !text-[calc(1.315rem_+_0.78vw)] font-semibold !leading-[1.25] !tracking-[normal] !mb-3 xxl:!pr-20">
                  Sharper financial foresight and pragmatic risk management.
                </h3>
                <p className="lead !text-[1.3rem] !leading-[1.55] font-medium !mb-0 xxl:!pr-10">
                  Our approach delivers enhanced profitability and performance
                  while ensuring robust and resilient risk management.
                </p>
              </div>
              {/* /column */}
              <div className="xl:w-8/12 lg:w-8/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] !mt-[50px] xl:!mt-2 lg:!mt-2 max-w-full">
                <div className="flex flex-wrap mx-[-15px] items-baseline counter-wrapper !mt-[-30px] !text-center">
                  <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] !mt-[30px] max-w-full">
                    <figure className="">
                      <img
                        className="w-[64px] mx-auto mb-3"
                        srcSet="/assets/images/all-images/finicon1.svg"
                        alt="image"
                        src="/assets/images/all-images/finicon1.svg"
                        width={50}
                        height={50}
                      />
                    </figure>
                    <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] font-semibold !tracking-[normal] !leading-none !mb-2">
                      <Counter max={50} />%
                    </h3>
                    <p className="!mb-0 text-xl">
                      of data breaches are caused by failures in risk management
                      practises.
                    </p>
                  </div>
                  {/*/column */}
                  <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] !mt-[30px] max-w-full">
                    <figure className="">
                      <img
                        className="w-12 mx-auto mb-3"
                        srcSet="/assets/images/all-images/finicon2.svg"
                        alt="image"
                        src="/assets/images/all-images/finicon2.svg"
                        width={50}
                        height={50}
                      />
                    </figure>

                    <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] font-semibold !tracking-[normal] !leading-none !mb-2">
                      <Counter max={78} />%
                    </h3>
                    <p className="!mb-0 text-xl">
                      of organisations report investing more in risk management
                      technology over the past two years.
                    </p>
                  </div>
                  {/*/column */}
                  <div className="xl:w-4/12 lg:w-4/12 md:w-4/12 w-full flex-[0_0_auto] !px-[15px] !mt-[30px] max-w-full">
                    <figure className="">
                      <img
                        className="w-12 mx-auto mb-3"
                        srcSet="/assets/images/all-images/finicon3.svg"
                        alt="image"
                        src="/assets/images/all-images/finicon3.svg"
                        width={50}
                        height={50}
                      />
                    </figure>
                    <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] font-semibold !tracking-[normal] !leading-none !mb-2">
                      <Counter max={62} />
                      %
                    </h3>
                    <p className="!mb-0 text-xl">of CFO’s report a digital skills gap in
their teams.</p>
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
        </div>
        {/*/.card-body */}
      </div>
    </section>
  );
}
