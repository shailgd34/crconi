import Link from "next/link";
import Counter from "../common/Counter";


export default function CounterSection({title, subtitle, description, facts = [], start = 0, end = 4 }) {
  const visibleFacts = facts.slice(start, end);
  return (
    <section className="wrapper py-8 lg:py-24 bg-white mb-0">
      <div className="container mx-auto ">
        <div className="flex flex-wrap mx-[-15px] xl:mx-0 lg:mx-0 items-center gap-y-8">
          <div className="xl:w-6/12 lg:w-6/12 flex-[0_0_auto] lg:px-0 xl:px-0 !px-[15px] max-w-full xl:!order-2 xl:!ml-[8.33333333%] lg:!order-2 lg:!ml-[8.33333333%] grid">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] lg:mx-[-12.5px] md:mx-[-12.5px] !mt-[-25px] items-center counter-wrapper isotope">
              {visibleFacts.map((elm, index) => (
        <div 
          key={index}
          className="item xl:w-6/12 lg:w-6/12 md:w-6/12 w-full flex-[0_0_auto] !px-[15px] xl:!px-[12.5px] lg:!px-[12.5px] md:!px-[12.5px] !mt-[25px] max-w-full"
        >
          <div className="card !shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] bg-white transform rounded-sm transition-transform duration-500 ease-in-out hover:-translate-y-[6px]">
            <div className="card-body flex-[1_1_auto] p-[1.5rem] min-h-40 ">
              <div className="flex lg:block xl:!flex flex-row">
                <div>
                  {/* Icon Image */}
                  <div className=" pointer-events-none !mx-auto !mr-4 lg:!mb-3 xl:!mb-0 w-12 h-12 !inline-flex !items-center !justify-center !leading-none !p-0 ">
                    <img 
                      src={elm.image} 
                      alt="icon" 
                      className="w-12 h-12 object-contain" 
                    />
                  </div>
                </div>
                <div>
                  {/* Counter with suffix */}
                  <h3 className="counter !mb-1 xl:!text-[2rem] !text-[calc(1.325rem_+_0.9vw)] !tracking-[normal] !leading-none">
                    <Counter max={elm.number} />{elm.suffix || ""}
                  </h3>
                  {/* Description */}
                  <p className="!mb-0 text-[18px]">{elm.description}</p>
                </div>
              </div>
            </div>
            {/*/.card-body */}
          </div>
          {/*/.card */}
        </div>
      ))}
            </div>


            <div className="flex flex-wrap -mx-[15px]">
       
    </div>
            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] lg:px-0 xl:px-0 !px-[15px] max-w-full">
            <h2 className="xl:!text-[1.9rem] !text-[calc(1.315rem_+_0.78vw)] !leading-[1.25] font-bold !mb-3">
              {title}
            </h2>
            <p className="lead !text-[1.7rem] !leading-[1.5] font-medium">
               {subtitle}
            </p>
            <p className="!mb-0 text-[18px] leading-[1.7] mt-4">
              {description}
            </p>
          </div>
          {/*/column */}
        </div>
      </div>
    </section>
  );
}
