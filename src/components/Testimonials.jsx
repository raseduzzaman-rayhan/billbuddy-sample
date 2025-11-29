import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaStar, FaRegStar } from "react-icons/fa";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
    {
        name: "Mahmud Hossain",
        role: "Business Consultant",
        image: "https://i.ibb.co.com/sp4dBnQy/Arif-Rahman.jpg",
        text: "“Your utility website completely simplified how I manage client data and reports. It saves me hours every week!”",
        star: "5",
    },
    {
        name: "Imran Ahmed",
        role: "Corporate Strategist",
        image: "https://i.ibb.co.com/gZ4K85MR/Abhijit-Ghosh.jpg",
        text: "“The analytics dashboard is brilliant! I can now track company performance in real-time without juggling multiple tools.”",
        star: "4",
    },
    {
        name: "Rupa Chowdhury",
        role: "Creative Director",
        image: "https://i.ibb.co.com/hxzp3fkd/2476604.jpg",
        text: "“The design tools on your platform are seamless. I love how easily I can collaborate with my team and share assets.”",
        star: "5",
    },
    {
        name: "Shiuli Dutta",
        role: "Human Resources Manager",
        image: "https://i.ibb.co.com/bjF2X1V1/Shiuli-Dutta.jpg",
        text: "“Our HR processes have become much faster since using this platform. Onboarding and tracking are now effortless.”",
        star: "4",
    },
    {
        name: "Jahidul Karim",
        role: "Software Engineer",
        image: "https://i.ibb.co.com/mrTvXstG/Farhan-Ahmed.jpg",
        text: "“I integrated your API services into our system — the performance boost was incredible. Super developer-friendly!”",
        star: "5",
    },
    {
        name: "Trisha Rahman",
        role: "Digital Marketing Specialist",
        image: "https://i.ibb.co.com/ch0nwY3T/Trisha-Rahman.webp",
        text: "“The SEO audit feature helped my clients’ websites grow by 40%. Your tools make digital marketing so much easier.”",
        star: "5",
    },
    {
        name: "Rakib Hasan",
        role: "Data Analyst",
        image: "https://i.ibb.co.com/DP7B6zTz/Rahat-Hossain.jpg",
        text: "“Data visualization became so much easier! The reports are clean, insightful, and ready to share with stakeholders.”",
        star: "4",
    },
    {
        name: "Nandita Chakraborty",
        role: "UI/UX Designer",
        image: "https://i.ibb.co.com/Zz8y4M5W/Nandita-Chakraborty.webp",
        text: "“I use your prototyping tools daily — fast, intuitive, and perfect for client approvals and creative presentations.”",
        star: "5",
    },
    {
        name: "Kamrul Islam",
        role: "Finance Manager",
        image: "https://i.ibb.co.com/Tq0xMb98/Kamrul-Islam.png",
        text: "“Managing expenses and financial summaries is effortless now. The automation saved me countless hours.”",
        star: "4",
    },
    {
        name: "Sayema Islam",
        role: "Project Manager",
        image: "https://i.ibb.co.com/fYj4Lw6R/Sayema-Islam.webp",
        text: "“Your project dashboard keeps our entire team aligned. Tasks, timelines, and progress tracking all in one place.”",
        star: "5",
    },
    {
        name: "Arif Mahmud",
        role: "Entrepreneur",
        image: "https://i.ibb.co.com/hRhNwpHw/arif.jpg",
        text: "“As a startup founder, this platform has been a game-changer — billing, team chat, and reports in one smooth workflow.”",
        star: "5",
    },
    {
        name: "Oishi Sengupta",
        role: "Research Scientist",
        image: "https://i.ibb.co.com/dJBgBbFK/Oishi-Sengupta.jpg",
        text: "“Your data collection and analysis tools made my research faster and more structured than ever before.”",
        star: "4",
    },
];

const Testimonials = () => {
    return (
        <div className="py-16 bg-gradient-to-r from-black via-[#020024] to-[#010037]">
            {/* Section Header */}
            <div className="text-center mb-10 text-white drop-shadow-md">
                <h2 className="text-6xl font-bold leading-tight">What does the client say?</h2>
                <p className="mt-2 text-blue-50 max-w-2xl mx-auto">
                    Our clients say the platform transformed their workflow — saving time,
                    improving efficiency, and simplifying complex tasks with smart tools.
                </p>
            </div>

            {/* Swiper */}
            <div className="max-w-6xl mx-auto px-4">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    speed={800}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-12"
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white backdrop-blur-sm hover:shadow-2xl transition-all duration-500 rounded-2xl p-8 flex flex-col items-center text-center">

                                {/* Dynamic Stars */}
                                <div className="flex justify-center mb-4 space-x-1">
                                    {[...Array(5)].map((_, i) =>
                                        i < item.star ? (
                                            <FaStar key={i} className="text-yellow-400" size={20} />
                                        ) : (
                                            <FaRegStar key={i} className="text-yellow-400" size={20} />
                                        )
                                    )}
                                </div>

                                {/* Text */}
                                <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                                    {item.text}
                                </p>

                                {/* Profile */}
                                <div className="flex items-center space-x-3">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
                                    />
                                    <div className="text-left">
                                        <h4 className="text-gray-900 font-semibold">{item.name}</h4>
                                        <p className="text-gray-500 text-sm">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Testimonials;
