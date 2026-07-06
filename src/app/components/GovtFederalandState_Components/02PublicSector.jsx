"use client";
import Counter from "../common/Counter";

export default function PublicSector() {
  return (
    <>
      <section className="wrapper !bg-white">
        <div className="container py-[2.5rem] xl:pt-20 lg:pt-20 md:pt-20 xl:pb-20 lg:pb-20 md:pb-20">
          <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-50px] xl:!mt-0 lg:!mt-0">
            <div className="xl:w-4/12 lg:w-4/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] max-w-full text-center lg:text-left xl:text-left !mt-[50px] xl:!mt-0 lg:!mt-0">
              <h3 className="xl:!text-[2.4rem] !leading-[1.3] !text-[calc(1.305rem_+_0.66vw)] font-semibold !mb-3">
                Public sector snapshot
              </h3>
              <p className="lead !text-[20px] !leading-[1.6] font-medium !mb-0 xxl:!pr-10">
                Efficient and timely service delivery is paramount
              </p>
            </div>
            {/* /column */}
            <div className="xl:w-8/12 lg:w-8/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] max-w-full xl:!mt-2 lg:!mt-2 !mt-[50px]">
              <div className="flex flex-wrap mx-[-15px] items-start counter-wrapper !mt-[-30px] !text-center justify-center">
                <div className="sm:w-6/12 xl:w-3/12 lg:w-3/12 md:w-3/12  flex-[0_0_auto] !px-[15px] !mt-[30px]">
                  <img src="../../assets/images/elements/datainsights.webp" alt="" width={64} height={64} className="!mb-5 mx-auto" />

                  <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] !tracking-[normal] !leading-none !mb-2 font-semibold">
                    <Counter max={78} />%
                  </h3>
                  <p className="!text-[1.2rem] font-normal !mb-0">
                    of government transformation
                    efforts fall short due to
                    structural hurdles
                  </p>
                </div>
                {/*/column */}
                <div className="sm:w-6/12 xl:w-3/12 lg:w-3/12 md:w-3/12 flex-[0_0_auto] !px-[15px] !mt-[30px]">
                  <img src="../../assets/images/elements/emergingtech.webp" alt="" width={64} height={64} className="!mb-5 mx-auto" />
                  <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] !tracking-[normal] !leading-none !mb-2 font-semibold">
                    <Counter max={81} />%
                  </h3>
                  <p className="!text-[1.2rem] font-normal !mb-0">
                    of public service resources
                    will need to be upskilled in
                    contemporary technology
                    solutions
                  </p>
                </div>
                {/*/column */}
                <div className="sm:w-6/12 xl:w-3/12 lg:w-3/12 md:w-3/12 flex-[0_0_auto] !px-[15px] !mt-[30px]">
                  <img src="../../assets/images/elements/Automation.webp" alt="" width={64} height={64} className="!mb-5 mx-auto" />
                  <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] !tracking-[normal] !leading-none !mb-2 font-semibold">
                    <Counter max={45} />%
                  </h3>
                  <p className="!text-[1.2rem] font-normal !mb-0">
                    of GDP is utilised for all public
                    sector spending necessitating
                    efficiencies at all levels
                  </p>
                </div>
                {/*/column */}
                <div className="sm:w-6/12 xl:w-3/12 lg:w-3/12 md:w-3/12 flex-[0_0_auto] !px-[15px] !mt-[30px]">
                  <img src="../../assets/images/elements/digitalste.webp" alt="" width={64} height={64} className="!mb-5 mx-auto" />
                  <h3 className="counter xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] !tracking-[normal] !leading-none !mb-2 font-semibold">
                    $<Counter max={10} />B+
                  </h3>
                  <p className="!text-[1.2rem] font-normal !mb-0">
                    of spending will be required
                    over the next decade in
                    meeting Gen AI capabilities
                  </p>
                </div>
              </div>
              {/*/.row */}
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
