import React, { use } from 'react';
import Navbar from '../components/Navbar';
import SlideCard from '../components/SlideCard';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import Logo from '../components/Logo';



const frontPagePromise = fetch('/frontpage.json')
    .then(res => res.json());

const BannerSection = () => {
    const frontPageData = use(frontPagePromise);

    return (
        <div className="w-full h-screen overflow-hidden relative">
            {/* Navbar */}
            <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-10 py-1 z-20 text-white">
                <Logo></Logo>
                <Navbar />
            </nav>

            {/* Swiper Background Section */}
            <Swiper
                effect="fade"
                fadeEffect={{ crossFade: true }}
                spaceBetween={0}
                centeredSlides={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                speed={1500}
                loop={true}
                pagination={{ clickable: true }}
                modules={[Autoplay, EffectFade, Pagination, Navigation]}
                className="mySwiper"
            >
                {frontPageData.map((page) => (
                    <SwiperSlide key={page.id}>
                        <SlideCard page={page} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default BannerSection;
