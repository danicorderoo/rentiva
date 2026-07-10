import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "./styles.css";

import { Autoplay, Pagination } from "swiper/modules";

interface TmHalfImageProps {
  children?: React.ReactNode;
}

export default function TmHalfImage(props: TmHalfImageProps) {
  return (
    <div className="flex gap-6 h-screen w-full items-center justify-center bg-light-neutral8 p-6">
      <div className="w-[35%] h-full rounded-2xl">
        <Swiper
          pagination={true}
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          <SwiperSlide>
            <img
              src="/images/logo-rentiva-light.svg"
              alt="logo"
              className="w-28 h-7 absolute top-10 left-10"
            />
            <img
              src="/images/login-2.svg"
              alt="Rentiva"
              className="imgSwiper"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/logo-rentiva-light.svg"
              alt="logo"
              className="w-28 h-7 absolute top-10 left-10"
            />
            <img
              src="/images/login-1.svg"
              alt="Rentiva"
              className="imgSwiper"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/logo-rentiva-light.svg"
              alt="logo"
              className="w-28 h-7 absolute top-10 left-10"
            />
            <img
              src="/images/login-3.svg"
              alt="Rentiva"
              className="imgSwiper"
            />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="w-[50%] h-full login-scroll py-4 pr-2">
        {props.children}
      </div>
    </div>
  );
}
