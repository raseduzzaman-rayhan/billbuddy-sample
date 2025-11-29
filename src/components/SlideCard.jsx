import React from 'react';

const SlideCard = ({ page }) => {
    const { title, subtitle, image } = page;
    return (
        <div
            className="w-full h-screen bg-center bg-cover flex flex-col items-center justify-center text-white relative transition-all duration-1000"
            style={{
                backgroundImage: `url(${image})`,
            }}
        >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-center max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 heebo">
                    {title}
                </h2>
                <p className="text-lg md:text-xl mb-6 heebo">{subtitle}</p>
                <button className="text-xl bg-orange-400 hover:bg-orange-500 px-6 py-3 rounded-lg font-bold heebo">
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default SlideCard;