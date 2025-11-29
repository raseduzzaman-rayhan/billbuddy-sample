import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import DiscountCard from "./DiscountCard";


const allBillsPromise = fetch("/allBills.json").then((res) => res.json());

const DiscountCards = () => {
  const discounts = use(allBillsPromise); 

  const shuffled = [...discounts].sort(() => 0.5 - Math.random());
  const uniqueDiscounts = shuffled.slice(0, 10);

  return (
    <div className="flex flex-col items-center justify-center bg-gradient-to-r from-black via-[#020024] to-[#010037] overflow-hidden py-16 px-6">
      {/* Headline */}
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 uppercase tracking-wide text-center">
        Pay Bills Anytime, Anywhere
      </h2>

      {/* Slider */}
      <div className="w-full max-w-6xl">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}
          spaceBetween={16}
          loop={true}
          speed={2500}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          className="!overflow-visible"
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
          }}
        >
          {uniqueDiscounts.map((item) => (
            <SwiperSlide key={item.id} className="!overflow-visible">
              <div className="relative z-10 hover:z-50 transition-transform duration-300 hover:scale-105">
                <DiscountCard item={item} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default DiscountCards;
