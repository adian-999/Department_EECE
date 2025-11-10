



"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

const Banner = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto rounded-3xl my-12">
      {/* Carousel */}
      <Swiper
        modules={[Navigation, Autoplay]}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation={true}
        className="rounded-3xl"
      >
        <SwiperSlide>
          <img
            src="/pexels-kelly-2898199.jpg"
            className="w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-3xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/pexels-pixabay-159201.jpg"
            className="w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-3xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/pexels-pixabay-163100.jpg"
            className="w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-3xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/pexels-pixabay-236089.jpg"
            className="w-full h-[250px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-3xl"
          />
        </SwiperSlide>
      </Swiper>

      {/* Overlay Text */}
      <div className="absolute inset-0 flex items-center px-4 sm:px-8 md:px-12">
        <div className="max-w-lg bg-black/50 p-4 sm:p-6 hidden md:block rounded-2xl text-white z-20">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Welcome to EECE Family
          </h3>
          <ul className="mt-3 space-y-1 sm:space-y-2 text-sm sm:text-base md:text-lg">
            <li>Excellence in Education, Innovation in Research</li>
            <li>Shaping tomorrow’s innovators through research and education.</li>
            <li>
              Empowering students with cutting-edge knowledge in engineering and
              technology.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Banner;



