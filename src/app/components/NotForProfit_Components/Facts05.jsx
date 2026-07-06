import Counter from "../common/Counter";
import { facts } from "../data/facts";
import React from "react";

export default function Facts() {
  return (
    <section className="pt-0 lg:pt:20 bg-white">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px]">
          <div className="xl:w-10/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto">
            <div
              className="card image-wrapper bg-full bg-image bg-overlay bg-cover bg-[center_center] bg-no-repeat !bg-scroll !relative before:rounded-[0.4rem] before:bg-[rgba(30,34,40,.4)] before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 -mb-20 z-10 rounded-lg mt-8"
              style={{
                backgroundImage: "url(/assets/images/bg/bg2.jpg)",
              }}
            >
              <div className="card-body p-[1.25rem] xl:!p-[2.5rem] z-20">
                <div className="flex flex-wrap mx-[-15px] items-center counter-wrapper !mt-[-40px] !text-center !text-white">
                  {facts.map((elm, i) => (
                    <div
                      key={i}
                      className="w-6/12 xl:w-3/12 lg:w-3/12 flex-[0_0_auto] !px-[15px] max-w-full !mt-[40px] z-70"
                    >
                      <h3 className="counter counter-lg text-white xl:!text-[3.2rem] !text-[calc(1.3-rem_+_1.14vw)] !tracking-[normal] !leading-none !mb-2 font-semibold">
                        <Counter max={elm.number} />{elm.suffix}
                      </h3>
                      <p className="!m-0 text-white text-sm lg:text-lg mt-2">{elm.description}</p>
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
      </div>
    </section>
  );
}
