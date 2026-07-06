import Counter from "../common/Counter";
import { stats } from "../data/facts";
import React from "react";

export default function FactSection() {
  return (
   <section>
     <div className="container flex flex-wrap mx-auto ">
      <div className="xl:w-12/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto">
        <div className="card image-wrapper bg-full bg-image  bg-cover bg-[#433EE6] bg-no-repeat !bg-scroll !relative z-0 before:rounded-[0.4rem]">
          <div className="card-body p-[2.25rem] xl:!p-[2.5rem]">
            <div className="flex flex-wrap mx-[-15px] counter-wrapper !mt-[-40px] !text-center !text-white items-start justify-between">
              {stats.map((elm, i) => (
                <div
                  key={i}
                  className="w-full md:w-1/2 xl:basis-[22%] !px-[15px] !mt-[40px] max-w-full text-left"
                >
                  <h3 className="counter counter-lg !text-white xl:!text-[3rem] font-bold !text-[calc(1.345rem_+_1.14vw)] !tracking-[normal] !leading-none !mb-4">
                    <span>{elm.Preffix}</span>
                    <Counter max={elm.number} />
                    <span>{elm.suffix}</span>
                  </h3>
                  <p className="!m-0 text-white text-[16px] lg:text-[18px]">{elm.description}</p>
                </div>
              ))}
            </div>
            {/*/.row */}
          </div>
          {/*/.card-body */}
        </div>
        {/*/.card */}
      </div>
      {/* /column */}
    </div>
   </section>
  );
}
