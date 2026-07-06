'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const clints = [
  { image: 'assets/images/all-images/Pic6.webp' },
  { image: 'assets/images/all-images/Pic7.webp' },
  { image: 'assets/images/all-images/Pic8.webp' },
  { image: 'assets/images/all-images/Pic9.webp' },
  { image: 'assets/images/all-images/Pic10.webp' },
  { image: 'assets/images/all-images/Pic11.webp' },
  { image: 'assets/images/all-images/Pic12.webp' },
  { image: 'assets/images/all-images/Pic13.webp' },
  { image: 'assets/images/all-images/Pic14.webp' },
  { image: 'assets/images/all-images/Pic15.webp' },
  { image: 'assets/images/all-images/Pic16.webp' },
  { image: 'assets/images/all-images/Pic17.webp' },
  { image: 'assets/images/all-images/Pic18.webp' },
  { image: 'assets/images/all-images/Pic19.webp' },
  { image: 'assets/images/all-images/Pic20.webp' },
  { image: 'assets/images/all-images/Pic21.webp' },
  { image: 'assets/images/all-images/Pic22.webp' },
  { image: 'assets/images/all-images/Pic23.webp' },
];

export default function ClientSection() {
  return (
    <section className="client-section md:py-10 py-8 bg-white overflow-x-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-6 grid-cols-1 gap-4 items-center">
          <h4 className="font-normal text-2xl lg:text-start text-center">
            Technologies we  <br className="lg:block hidden" />
           work with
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
