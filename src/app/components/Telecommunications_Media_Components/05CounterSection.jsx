import Counter from "../common/Counter";
import { fact } from "../data/facts";
import React from "react";

export default function Facts() {
  return (
    <section className="wrapper bg-[#edf2fc]">
      <div className="container pt-[0rem]">
        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-50px] xl:!mt-0 lg:!mt-0 !mb-2 items-center py-12">
          <div className="xl:w-4/12 lg:w-8/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px]  xl:!mt-0 lg:!mt-0 max-w-full">
            <h3 className="!text-[calc(2.315rem_+_1-.78vw)] font-semibold xl:!text-[1.9rem] !mb-0 xxl:!pr-20 pb-10 lg:pb-0 text-center lg:text-left">
              What we’re <br className="max-sm:hidden" /> seeing
            </h3>
          </div>
          {/* /column */}
          <div className="lg:w-8/12 xl:w-8/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] max-w-full xl:!mt-2 lg:!mt-2">
            <div className="flex flex-wrap mx-[-15px] items-center counter-wrapper !mt-[-30px] !text-center justify-between">
              {fact.slice(0, 3).map((elm, i) => (
                <div
                  key={i}
                  className="xl:w-3/12 lg:w-3/12 md:w-3/12 w-full flex-[0_0_auto] !px-[15px] !mt-[30px] max-w-full"
                >
                  <h3 className="counter counter-lg !text-[calc(1.35rem_+_1.2vw)] !tracking-[normal] !leading-none !mb-[.5rem] xl:!text-[2.25rem] font-semibold">
                    {elm.prefix}
                    <Counter max={elm.number} />
                    {elm.suffix}
                  </h3>
                  <p className="font-medium text-xl !mb-0">{elm.description}</p>
                </div>
              ))}
            </div>

            {/*/.row */}
          </div>
          {/* /column */}
        </div>
        {/* /.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
