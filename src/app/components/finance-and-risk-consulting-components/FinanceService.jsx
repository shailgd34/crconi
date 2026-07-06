"use client";
import { services03 } from "@/app/components/data/services";

export default function FinanceService({
  subtitle,
  
}) {
  

  return (
    <section
      id="howcanfirst"
      className="wrapper bg-[#282B31] text-[#cacaca] py-20 lg-py-20"
    >
      <div className="container">
        <div className="">
          {/* LEFT Sticky Column */}
          <div className="lg:w-3/3 w-full">
            <div className="">
              <div className="flex section-title9 justify-center">
                <h5 className="text-lg leading-[1.35] !text-white mb-3 text-center">
                How we can help
              </h5>
              </div>
              <h3
                className="
    text-white font-semibold text-center mx-auto leading-[1.2]
    w-[90%] sm:w-[80%] md:w-[75%] lg:w-[70%]
    text-2xl sm:text-3xl md:text-4xl lg:text-5xl
  "
              >
                {subtitle}
              </h3>
            </div>
          </div>

          {/* RIGHT Scrollable Column */}
          <div className="lg:w-4/4 w-full">
            <div className="flex flex-wrap -mx-4">
              {services03.map((service, index) => (
                <div key={index} className="w-full md:w-1/4 pr-6 mt-[45px]">
                  <div className="flex items-center justify-center flex-col text-center">
                    <img
                      src={service.icon}
                      alt={service.title}
                      width={64}
                      height={64}
                      className=" w-16 h-16 object-contain hover:-translate-y-1.5 transition-all duration-[400ms] mb-3 mx-auto"
                    />
                    <div>
                      <h4 className="text-white mb-2 font-semibold text-[22px]">
                        {service.title}
                      </h4>
                      <p className="mb-0 text-[#cacaca] text-[16px]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
