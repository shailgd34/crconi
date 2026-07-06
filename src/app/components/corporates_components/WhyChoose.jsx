"use client";
import { useState } from "react";
import Link from "next/link";

const tabData = [
  {
    id: "data-fatigue",
    title: "Data Fatigue",
    icon: "/assets/images/all-images/Data Fatigue icon.webp",
    images: ["/assets/images/all-images/Data Fatigue pic.webp"],
    description: "Making sense of your data is getting more complex and costly.",
    descriptionInner:
      "The past decade has seen an explosion in operational data across industries, leading to overwhelming amounts of analysis with minimal gains. Corporates will be required to,",
    listFeatures: [
      "Control information flows, to optimise data analysis times.",
      "Invest in the most relevant and value providing data solutions.",
      "Integrate data across systems and channels.",
      "Democratise decision making through data insights and access.",
    ],
  },
  {
    id: "ai-disruption",
    title: "AI Disruption",
    icon: "/assets/images/all-images/AI Disruption icon.webp",
    images: ["/assets/images/all-images/AI Disruption pic.webp"],
    description: "Picking the right AI solutions that truly deliver value and growth.",
    descriptionInner:
      "The past decade has seen an explosion in operational data across industries, leading to overwhelming amounts of analysis with minimal gains. Corporates will be required to,",
    listFeatures: [
      "Control information flows, to optimise data analysis times.",
      "Invest in the most relevant and value providing data solutions.",
      "Integrate data across systems and channels.",
      "Democratise decision making through data insights and access.",
    ],
  },
  {
    id: "omnichannel-operations",
    title: "Omnichannel Operations",
    icon: "/assets/images/all-images/Omnichannel operations icon.webp",
    images: ["/assets/images/all-images/omnichanneloperationspic.webp"],
    description: "Integrated operational and servicing channels across mediums.",
    descriptionInner:
      "Your operational footprints across mediums shall need to grow and be standardised. Internal and external interfaces will need to be digital native. Value and cost calculations shall be driven by,",
    listFeatures: [
      "Reducing or removing cost of low value activities",
      "Early and decisive decision making through agentic solutions.",
      "Tighter integration between edge analytics and strategy.",
      "Delivering personalised and timely service to enhance brand value.",
    ],
  },
];

export default function WhyChoose() {
  const [activeTab, setActiveTab] = useState(tabData[0].id);

  const renderImages = (images) => (
    <div className="flex flex-wrap gap-4 mb-6 image-overlay-hover relative overflow-hidden">
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Visual ${index + 1}`}
          className="w-full shadow-md rounded-lg"
        />
      ))}
    </div>
  );

  return (
    <section className="py-10 sm:py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <h2 className="xl:text-3xl text-[calc(1.325rem_+_0.9vw)] leading-[1.2] font-bold tracking-normal mb-3">
            Digital Trends for Corporates
          </h2>
          <h4 className="text-xl font-medium text-gray-600">
            Here are three key trends we see across the Corporate landscape.
          </h4>
        </div>

        {/* Tabs */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
          {tabData.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              aria-expanded={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center p-4 rounded-md transition text-left border shadow-sm hover:shadow-lg hover:bg-[#DBA9EB] ${
                activeTab === tab.id
                  ? "shadow-lg bg-[#DBA9EB] border-purple-500"
                  : "shadow-none border-gray-200 bg-white"
              }`}
            >
              <img src={tab.icon} alt="icon" className="w-16 h-16 mr-4" />
              <div>
                <h3 className="text-[24px] font-semibold">{tab.title}</h3>
                <p className="text-[18px] text-gray-600">{tab.description}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-10">
          {tabData.map(
            (tab) =>
              activeTab === tab.id && (
                <div
                  key={tab.id}
                  id={`panel-${tab.id}`}
                  role="tabpanel"
                  className="flex flex-col lg:flex-row gap-10 transition-all duration-300 items-center"
                >
                  <div className="w-full">{renderImages(tab.images)}</div>
                  <div className="w-full">
                    <h2 className="text-2xl font-bold mb-4">{tab.title}</h2>
                    <p className="text-gray-700 mb-4 text-[16px] lg:text-[18px]">{tab.descriptionInner}</p>

                    <ul className="space-y-3">
                      {tab.listFeatures.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <img
                            src="/assets/images/icons/check11.svg"
                            alt="check"
                            className="mr-0 w-6 h-6"
                          />
                          <span className="text-[16px] lg:text-[18px]">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-4 relative">
                      <Link href="/contact" className="group btn btn-primary1">
                        Learn More
                        <span className="btn-primary1-icon">
                          <i className="fa-solid fa-arrow-right"></i>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              )
          )}
        </div>
      </div>
    </section>
  );
}
