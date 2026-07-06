// FactSection.jsx
"use client";
import Counter from "./Counter";

export default function FactSection({ FactIcon, start = 0, end = 4 }) {
  const visibleItems = FactIcon.slice(start, end);

  return (
    <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] lg:mx-[-12.5px] md:mx-[-12.5px] !mt-[-25px] items-center counter-wrapper isotope">
              {visibleItems.slice(0, 4).map((elm, index) => (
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
                      className="w-10 h-10 object-contain" 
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
  );
}
