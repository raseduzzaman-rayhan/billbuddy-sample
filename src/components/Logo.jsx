import React from "react";
import { Link } from "react-router";

const Logo = () => {
    return (
        <div className="flex justify-center items-center">
            <Link to="/">
                <div className="relative">
                    <div className="flex justify-center items-center w-10 h-10 border-b-4 border-r-4 border-t-white border-orange-400 rounded-md scale-105 hover:scale-125 transform transition duration-300">
                        <div className="text-3xl font-extrabold orbitron text-orange-400 transform transition duration-300">B</div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Logo;