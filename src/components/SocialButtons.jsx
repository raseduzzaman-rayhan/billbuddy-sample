import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const SocialButtons = () => {
    return (
        <div className="flex flex-col gap-4 w-full max-w-md">
            {/* Facebook Button */}
            <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 w-full hover:bg-gray-50 transition">
                <div className="bg-[#1877F2] text-white rounded-full flex items-center justify-center w-7 h-7">
                    <FaFacebookF size={14} />
                </div>
                <span className="text-gray-900 font-medium">
                    Continue with Facebook
                </span>
            </button>

            {/* Google Button */}
            <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 w-full hover:bg-gray-100 transition">
                <div className="w-7 h-7 flex items-center justify-center">
                    <FcGoogle size={30} />
                </div>
                <span className="text-gray-900 font-medium">Continue with Google</span>
            </button>
        </div>
    );
};

export default SocialButtons;