import React, {  useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
// import ProfileModal from './ProfileModal';
import { CgCloseR } from 'react-icons/cg';
import { IoMenuSharp } from 'react-icons/io5';

const Navbar = () => {

    // const { user, logOut } = use(AuthContext);
    const [open, setOpen] = useState(false);
    // const [isModalOpen, setIsModalOpen] = useState(false);
    // const handleLogOut = () => {
    //     console.log("User trying to logout");
    //     logOut()
    //         .then(() => {
    //             alert("Sign-out successful.")
    //         }).catch((error) => {
    //             console.log(error);
    //         });
    // }

    const location = useLocation();
    const navItems = [
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
    ];
    // if (user) {
    //     navItems.splice(1, 0, { name: "My Bills", path: "/my-bills" });
    //     navItems.splice(2, 0, { name: "My Profile", path: "/profile" });
    // }
    // console.log(location);
    return (
        <nav className="w-full py-6">
            <div className="max-w-6xl flex justify-end items-center space-x-5 mx-auto py-2">

                {/* Menu Links */}
                <nav className="hidden md:flex flex-wrap gap-8 tracking-wider font-semibold text-sm md:text-base">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={`transition-colors duration-200 ${location.pathname === item.path
                                ? "text-white"
                                : "text-orange-400"
                                } hover:text-orange-500`}
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Login Button */}
             
                        <Link to="/login">
                            <button className="bg-orange-400 hover:bg-orange-500 text-white font-medium px-8 py-2 rounded-md transition-all duration-200">
                                Login
                            </button>
                        </Link>
                   
            </div>

        </nav>
    );
};

export default Navbar;


// import React, { useState, useContext } from "react";
// import ProfileModal from "./ProfileModal";
// import { AuthContext } from "../Provider/AuthProvider";

// const Navbar = () => {
//     const { user, logOut } = useContext(AuthContext);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     return (
//         <nav className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 shadow-md">
//             <h1 className="text-2xl font-bold text-blue-600">PayEase</h1>

// {user && (
//     <div className="flex items-center gap-3">
//         <img
//             src={user?.photoURL || "https://i.ibb.co/FYzZ9zG/user-avatar.png"}
//             alt="Profile"
//             className="w-10 h-10 rounded-full cursor-pointer border-2 border-blue-500"
//             onClick={() => setIsModalOpen(true)}
//         />
//     </div>
// )}

// <ProfileModal
//     user={user}
//     isOpen={isModalOpen}
//     onClose={() => setIsModalOpen(false)}
//     onLogout={logOut}
// />
//         </nav>
//     );
// };

// export default Navbar;


// import React, { useState, useContext } from "react";
// import { AuthContext } from "../Provider/AuthProvider";
// import ProfileModal from "./ProfileModal";


// const Navbar = () => {
//     const { user, logOut } = useContext(AuthContext);
//     const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//     return (
//         <nav className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 shadow-md relative">
//             <h1 className="text-2xl font-bold text-blue-600">PayEase</h1>

//             {user && (
//                 <div className="relative">
//                     <img
//                         src={user?.photoURL || "https://i.ibb.co/FYzZ9zG/user-avatar.png"}
//                         alt="Profile"
//                         className="w-10 h-10 rounded-full cursor-pointer border-2 border-blue-500"
//                         onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                     />

//                     <ProfileModal
//                         user={user}
//                         isOpen={isDropdownOpen}
//                         onClose={() => setIsDropdownOpen(false)}
//                         onLogout={logOut}
//                     />
//                 </div>
//             )}
//         </nav>
//     );
// };

// export default Navbar;
