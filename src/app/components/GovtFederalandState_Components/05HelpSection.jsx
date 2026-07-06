"use client";
import { features } from "../data/services";

export default function HelpSection() {

return (

    <section className="wrapper bg-[#262b32] opacity-100 !text-[#cacaca]" id="help-section">
      <div className="container py-[4.5rem] xl:!py-24 lg:!py-24 md:!py-24">
    
        <div className="flex flex-wrap mx-[-15px]">
          <div className="md:w-12/12 w-full flex-[0_0_auto] !px-[15px] max-w-full !mx-auto ">
          <div className="flex section-title9 justify-center text-center">
            <div className="flex justify-center">
              <h5
              className="ms-0 text-white mb-3 text-center mx-auto"
              data-aos="fade-up"
              data-aos-duration="1000"
              style={{ color: "#fff" }}
            >
              How We Can Help
            </h5>
            </div>
          </div>
          
            <h2 className="xl:!text-[2rem] !text-[calc(1.315rem_+_0.78vw)] !leading-[1.25] font-medium !text-white !mb-[2.5rem] text-center">
              Our unique approach to public service solutions is based on harnessing our deep expertise and augmenting it with the optimum mix of people, technology and approach, to deliver high impact and high value outcomes.
            </h2>
          </div>
          {/* /column */}
        </div>
        {/* /.row */}
        <div
          className="flex flex-wrap mx-[-15px] xl:mx-[-20px] lg:mx-[-20px] md:mx-[-20px] !mt-[-40px] !text-center"
          data-cues="slideInDown"
          data-group="services"
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-3/12 xl:w-3/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[20px] lg:!px-[20px] md:!px-[20px] !mt-[40px] max-w-full"
            >
              <div className="icon btn btn-circle btn-lg btn-orange !text-white !bg-custom-color5 border-custom-color5 hover:text-white hover:bg-custom-color5 hover:!border-custom-color5 active:text-white active:bg-custom-color5 active:border-custom-color5 disabled:text-white disabled:bg-custom-color5 disabled:border-custom-color5 pointer-events-none !mb-5 xl:!text-[1.1rem] !w-[4rem] !h-[4rem] lg:!text-[calc(1.255rem_+_0.06vw)] md:!text-[calc(1.255rem_+_0.06vw)] max-md:!text-[calc(1.255rem_+_0.06vw)] !inline-flex !items-center !justify-center !leading-none !p-0 !rounded-[100%]">
                <i className={feature.iconClass} />
              </div>
              <h4 className="!text-white !text-[1.5rem] !leading-[1.45] font-semibold !mb-2">
                {feature.title}
              </h4>
              <p className="!mb-3 text-lg text-white font-normal">{feature.description}</p>
            </div>
          ))}
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
);

}