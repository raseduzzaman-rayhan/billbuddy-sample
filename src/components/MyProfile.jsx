import React from "react";
import { FiBell, FiEdit2, FiMail } from "react-icons/fi";
import { PiDotsThreeOutlineVerticalBold } from "react-icons/pi";

const MyProfile = () => {
    return (
        <div className="flex flex-col justify-center items-center space-y-6">
            {/* Profile Image with Border Ring */}
            <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-green-400 flex items-center justify-center">
                    <img
                        src="https://i.pravatar.cc/150?img=10"
                        alt="User"
                        className="w-28 h-28 rounded-full object-cover"
                    />
                </div>
            </div>

            {/* Welcome Section */}
            <div className="text-center">
                <p className="uppercase text-sm text-gray-500 tracking-widest">
                    Welcome!
                </p>
                <h2 className="text-2xl font-semibold text-gray-800">John Doe</h2>
                {/* <div className="inline-block mt-2 bg-green-100 text-green-600 text-xs font-medium px-3 py-1 rounded-full">
                   
                </div> */}

                <div className="rounded-2xl p-6 w-72 overflow-hidden bg-green-100 text-green-600 mt-2">
                    {/* Title */}
                    <p className="text-gray-500 text-sm font-medium mb-2">
                        Balance
                    </p>

                    {/* Amount */}
                    <h2 className="text-3xl font-bold text-gray-900">10,500 Taka</h2>

                    {/* Subtitle */}
                    <p className="text-gray-400 text-sm mt-1">Available</p>
                </div>
            </div>




            {/* Icons Section */}
            <div className="flex space-x-6 mt-2">
                <div className="bg-indigo-200 text-indigo-600 p-3 rounded-full cursor-pointer hover:bg-indigo-600 hover:text-indigo-50 transition hover:-rotate-12 duration-300 hover:scale-125">
                    <FiBell size={20} />
                </div>
                <div className="bg-indigo-200 text-indigo-600 p-3 rounded-full cursor-pointer hover:bg-indigo-600 hover:text-indigo-50 transition hover:-rotate-12 duration-300 hover:scale-125">
                    <FiEdit2 size={20} />
                </div>
                <div className="bg-indigo-200 text-indigo-600 p-3 rounded-full cursor-pointer hover:bg-indigo-600 hover:text-indigo-50 transition hover:-rotate-12 duration-300 hover:scale-125">
                    <FiMail size={20} />
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
