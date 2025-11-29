import React from "react";
import { FaStar } from "react-icons/fa";
import DiscountCards from "./DiscountCards";

const HeroSection = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-r from-black via-[#020024] to-[#010037] text-white p-10">
            <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl w-full gap-10">
                {/* Left Side */}
                <div className="text-left pl-10">
                    <h1 className="text-6xl font-bold leading-tight">
                        Pay Smarter.
                        <br />
                        <span className="relative">
                            Live Easier.
                            <span className="absolute left-0 -bottom-2 w-full h-[3px] bg-white rounded-full"></span>
                        </span>
                    </h1>
                    <button className="mt-10 px-8 py-3 border border-blue-500 text-white rounded-full text-lg font-medium hover:bg-blue-500/10 scale-105 hover:scale-125 transition-all duration-300">
                        Explore Features
                    </button>
                </div>

                {/* Right Side */}
                <div className="max-w-md">
                    <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                        Stay on top of every bill with Bill Buddy — the smart platform that lets you track, manage, and pay all your utilities in seconds.
                    </p>

                    {/* Avatars + Rating */}
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-3">
                            <img
                                src="https://randomuser.me/api/portraits/women/45.jpg"
                                alt=""
                                className="w-10 h-10 rounded-full border-2 border-black"
                            />
                            <img
                                src="https://randomuser.me/api/portraits/women/68.jpg"
                                alt=""
                                className="w-10 h-10 rounded-full border-2 border-black"
                            />
                            <img
                                src="https://randomuser.me/api/portraits/men/75.jpg"
                                alt=""
                                className="w-10 h-10 rounded-full border-2 border-black"
                            />
                            <img
                                src="https://randomuser.me/api/portraits/men/31.jpg"
                                alt=""
                                className="w-10 h-10 rounded-full border-2 border-black"
                            />
                        </div>

                        <p className="text-gray-300 text-base">
                            <span className="font-semibold text-white">6k+ reviews</span> (4.8 of 5)
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-5">
                <DiscountCards />
            </div>
        </div>
    );
};

export default HeroSection;
