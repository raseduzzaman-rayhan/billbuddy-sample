import React from "react";
import {
    FaMobileAlt,
    FaGlobe,
    FaHouseUser,
    FaTint,
    FaBolt,
    FaSatelliteDish,
    FaCreditCard,
    FaWifi,
    FaPhone,
    FaTv,
    FaFlask,
    FaTrain,
} from "react-icons/fa";

const iconMap = {
    FaMobileAlt: <FaMobileAlt />,
    FaGlobe: <FaGlobe />,
    FaHouseUser: <FaHouseUser />,
    FaTint: <FaTint />,
    FaBolt: <FaBolt />,
    FaSatelliteDish: <FaSatelliteDish />,
    FaCreditCard: <FaCreditCard />,
    FaWifi: <FaWifi />,
    FaPhone: <FaPhone />,
    FaTv: <FaTv />,
    FaFlask: <FaFlask />,
    FaTrain: <FaTrain />,
};

const DiscountCard = ({ item }) => {
    const { id, color, name, icon } = item;

    return (
        <div
            key={id}
            className={`relative w-44 h-48 rounded-3xl text-white shadow-xl 
      bg-gradient-to-br ${color} flex flex-col items-center justify-center 
      transition-all duration-500 hover:scale-110 hover:shadow-2xl overflow-hidden`}
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_10px_10px,_white_1px,_transparent_1px)] bg-[length:22px_22px]" />

            {/* Icon Container */}
            <div className="z-10 w-16 h-16 flex items-center justify-center bg-white/20 rounded-2xl shadow-inner mb-3 backdrop-blur-md border border-white/30">
                <div className="text-3xl">{iconMap[icon]}</div>
            </div>

            {/* Name */}
            <h3 className="z-10 text-lg font-semibold tracking-wide">{name}</h3>

            {/* Glow Ring */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-white/50 to-transparent blur-lg" />
        </div>
    );
};

export default DiscountCard;
