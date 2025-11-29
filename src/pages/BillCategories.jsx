// import React from "react";
// import { FaBolt, FaFaucet, FaSatelliteDish, FaReceipt, FaGasPump } from "react-icons/fa";
// import { GiGasStove } from "react-icons/gi";

// const bills = [
//     { id: 1, icon: <FaBolt size={40} />, name: "Electricity" },
//     { id: 2, icon: <GiGasStove size={40} />, name: "Piped Gas" },
//     { id: 3, icon: <FaGasPump size={40} />, name: "Cylinder Gas" },
//     { id: 4, icon: <FaFaucet size={40} />, name: "Water" },
//     { id: 5, icon: <FaSatelliteDish size={40} />, name: "DTH" },
//     { id: 6, icon: <FaReceipt size={40} />, name: "Utility Bill" },
// ];

// const BillCategories = () => {
//     return (
//         <div className="w-11/12 mx-auto py-16">
//             <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
//                 Pay Your Utility Bills Easily
//             </h1>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
//                 {bills.map((bill) => (
//                     <div
//                         key={bill.id}
//                         className="flex flex-col items-center justify-center p-5 bg-white shadow-md rounded-2xl hover:scale-105 transition-transform duration-300 cursor-pointer border border-gray-100"
//                     >
//                         <div className="text-blue-600 mb-3">{bill.icon}</div>
//                         <p className="text-gray-700 font-medium">{bill.name}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default BillCategories;



import React, { useState } from "react";
import {
    FaMobileAlt,
    FaSatelliteDish,
    FaCreditCard,
    FaWifi,
    FaPhone,
    FaTv,
    FaBolt,
    FaTrain,
    FaFlask,
    FaTint,
    FaHouseUser,
    FaGlobe,
} from "react-icons/fa";

const categories = [
    { id: 1, name: "Mobile", icon: <FaMobileAlt /> },
    { id: 2, name: "DTH", icon: <FaSatelliteDish /> },
    { id: 3, name: "DataCard", icon: <FaCreditCard /> },
    { id: 4, name: "Broadband", icon: <FaWifi /> },
    { id: 5, name: "Landline", icon: <FaPhone /> },
    { id: 6, name: "CableTv", icon: <FaTv /> },
    { id: 7, name: "Electricity", icon: <FaBolt /> },
    { id: 8, name: "Metro", icon: <FaTrain /> },
    { id: 9, name: "Gas", icon: <FaFlask /> },
    { id: 10, name: "Water", icon: <FaTint /> },
    { id: 11, name: "House Rent", icon: <FaHouseUser /> },
    { id: 12, name: "Internet", icon: <FaGlobe /> },
];

const BillCategoryBar = () => {
    const [active, setActive] = useState("Mobile");

    return (
        <div className="bg-[#0a2a4a] text-gray-400 flex flex-wrap justify-center gap-4 py-4 rounded-lg">
            {categories.map((cat) => (
                <div
                    key={cat.id}
                    onClick={() => setActive(cat.name)}
                    className={`flex flex-col items-center justify-center px-4 py-2 rounded-md cursor-pointer transition-all duration-300 ${active === cat.name
                            ? "bg-white text-blue-600 shadow-md"
                            : "hover:text-white hover:scale-105"
                        }`}
                >
                    <div className="text-2xl mb-1">{cat.icon}</div>
                    <span className="text-sm font-medium">{cat.name}</span>
                </div>
            ))}
        </div>
    );
};

export default BillCategoryBar;
