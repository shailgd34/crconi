import { listFeatures4 } from "../data/features";
export default function VideoSection() {
  return (
    <section className="bg-white" id="digitbutton">
      <div className="container mx-auto pb-12">
        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-50px] !mb-[4.5rem] xl:!mb-[7rem] lg:!mb-[7rem] md:!mb-[7rem] items-center">
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] !mt-[50px] max-w-full !relative">
            <div className="flex flex-wrap !relative overlap-grid-2">
              <div className="item xl:w-[100%] xl:z-[3] lg:w-[100%] lg:z-[3] lg:!mt-0 md:w-[10%] md:z-[3] md:ml-[0%] md:!mt-0">
                <figure className="!rounded-[.4rem] shadow-[0_0_1.25rem_rgba(30,34,40,0.04)] relative">
                  <video
                    className="w-full h-auto"
                    src="/assets/videos/dVideo1.mp4"
                    width={625}
                    height={590}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </figure>
              </div>
            </div>
          </div>
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] !px-[15px] !mt-[50px] max-w-full section-title8">
            <h5 className=" lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate !mb-3">
              How we can help
            </h5>
            <p className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Orchestrate change, gain operational insights and make the shift
              to a resilient, digital first, technology driven organisation
            </p>
            <p className=" text-[20px] font-medium pb-2">
              The future of operations rests on elevating it towards an agentic,
              insights driven and proactive model. Anticipate and fulfil
              expectations quicker with lower costs and higher integration with
              your strategic goals.
            </p>
            <div className="flex flex-wrap mt-4">
              <p className="text-[18px] pb-2">
                We assist organisations in their Digital and Operational
                Transformation journey through
              </p>
              <div className="flex flex-wrap mx-[-15px] !mt-[-15px]">
                <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] !px-[15px] max-w-full">
                  <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                    {listFeatures4.slice(0, 3).map((elm, i) => (
                      <li
                        key={i}
                        className="relative  !mt-3 flex items-start gap-3"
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
                <div className="xl:w-6/12 w-full flex-[0_0_auto] !mt-[15px] !px-[15px] max-w-full">
                  <ul className="pl-0 list-none bullet-bg bullet-soft-primary !mb-0">
                    {listFeatures4.slice(3).map((elm, i) => (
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
              {/*/column */}
            </div>
            {/*/.row */}
          </div>
          {/*/column */}
        </div>
      </div>
    </section>
  );
}
