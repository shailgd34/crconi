"use client";

export default function Services({
  subtitle,
  title,
  services = [],
  start = 0,
  end = 6,
}) {
  const visibleServices = services.slice(start, end);

  return (
    <section
      id="howwe"
      className="wrapper bg-[#282B31] text-[#cacaca] py-20 lg-py-20"
    >
      <div className="container">
        <div className="">
          {/* LEFT Sticky Column */}
          <div className="lg:w-3/3 w-full">
            <div className="">
              <div className="flex justify-center section-title9">
                <h5 className="text-lg leading-[1.35] !text-white capitalize mb-3 text-center">
                {title ? title : "Why it matters"}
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
          <div className="lg:w-3/3 w-full">
            <div className="flex flex-wrap -mx-4">
              {visibleServices.map((service, index) => (
                <div key={index} className="w-full md:w-1/3 pr-6 mt-[45px]">
                  <div className="flex items-start">
                    <img
                      src={service.icon}
                      alt={service.title}
                      width={64}
                      height={64}
                      className="mr-5 w-16 h-16 object-contain hover:-translate-y-1.5 transition-all duration-[400ms]"
                    />
                    <div>
                      <h4 className="text-white mb-2 font-medium text-[20px]">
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
