'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const clints = [
  { image: 'assets/images/all-images/Australia Post.webp' },
  { image: 'assets/images/all-images/anz.svg' },
  { image: 'assets/images/all-images/australian government.svg' },
  { image: 'assets/images/all-images/Dep of Health.svg' },
  { image: 'assets/images/all-images/RACP.webp' },
  { image: 'assets/images/all-images/transurban.webp' },
  { image: 'assets/images/all-images/DJSIR.svg' },
  { image: 'assets/images/all-images/NAB.svg' },
  { image: 'assets/images/all-images/Taspol.svg' },
  { image: 'assets/images/all-images/Telstra.svg' },
  { image: 'assets/images/all-images/The Salvation Army.svg' },
  { image: 'assets/images/all-images/VicRoads.svg' },
  
];

export default function ExperienceSection() {
  return (
    <section className="client-section md:py-10 py-8 bg-white overflow-x-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-6 grid-cols-1 gap-4 items-center">
          <h4 className="font-normal text-2xl lg:text-start text-center">
           Our experience  
          </h4>
          <div className="lg:col-span-5">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={5}
              loop={true}
              spaceBetween={50}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                320: { slidesPerView: 2 },
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
              className="my-5"
            >
              {clints.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="flex items-center justify-center p-3">
                    <img src={`/${item.image}`} alt={`Slide ${index + 1}`} className='object-contain w-auto h-14' />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
