'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const clints = [
  { image: 'assets/images/all-images/Australia Post.webp' },
  { image: 'assets/images/all-images/SSC.webp' },
  { image: 'assets/images/all-images/hbk.webp' },
  { image: 'assets/images/all-images/Crown.webp' },
  { image: 'assets/images/all-images/RACP.webp' },
  { image: 'assets/images/all-images/transurban.webp' },
  { image: 'assets/images/all-images/Horizon Power.webp' },
  { image: 'assets/images/all-images/7_Eleven.webp' },
  { image: 'assets/images/all-images/Coles.webp' },
  
];

export default function ClientSection() {
  return (
    <section className="client-section md:py-10 py-8 bg-white overflow-x-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-6 grid-cols-1 gap-4 items-center">
          <h4 className="font-normal text-2xl lg:text-start text-center">
           Our experience  <br className="lg:block hidden" />
           in corporates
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
