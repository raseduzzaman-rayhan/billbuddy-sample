import React, { use } from "react";
import { IoIosFlower } from "react-icons/io";
import { FaFacebookF, FaGithub, FaYoutube } from "react-icons/fa";
import { Link, NavLink, useLocation } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Footer = () => {
    const { user } = use(AuthContext);
    const location = useLocation();

    const navItems = [
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
    ];
    if (user) {
        navItems.splice(1, 0, { name: "My Bills", path: "/my-bills" });
        navItems.splice(2, 0, { name: "My Profile", path: "/profile" });
    }

    const socialLinks = [
        {
            icon: <FaFacebookF />,
            url: "https://www.facebook.com/raseduzzaman.rayhan.2024/",
            bgColor: "bg-blue-50",
            hoverBg: "hover:bg-blue-700",
            textColor: "text-blue-700",
            textHoverColor: "hover:text-white",
        },
        {
            icon: <FaGithub />,
            url: "https://github.com/raseduzzaman-rayhan",
            bgColor: "bg-gray-100",
            hoverBg: "hover:bg-gray-800",
            textColor: "text-gray-700",
            textHoverColor: "hover:text-white",
        },
        {
            icon: <FaYoutube />,
            url: "https://www.youtube.com/",
            bgColor: "bg-pink-50",
            hoverBg: "hover:bg-red-500",
            textColor: "text-red-500",
            textHoverColor: "hover:text-white",
        },
    ];

    return (
        <footer className="bg-gradient-to-r from-black via-[#020024] to-[#010037] text-white pt-12 pb-6">
            {/* Divider with flower */}
            <div className="flex items-center justify-center mb-8">
                <div className="flex-grow h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
                <IoIosFlower className="mx-4 text-white" size={30} />
                <div className="flex-grow h-[2px] bg-gradient-to-r from-transparent via-orange-400 to-transparent"></div>
            </div>

            {/* Navigation */}
            <nav className="flex justify-center flex-wrap gap-8 mb-8 uppercase tracking-wider font-semibold text-sm md:text-base">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={`transition-colors duration-200 ${location.pathname === item.path ? "text-white" : "text-orange-400"
                            } hover:text-orange-500`}
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            {/* Social Icons */}
            <div className="flex justify-center gap-6 mb-8">
                {socialLinks.map((social, index) => (
                    <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 flex items-center justify-center rounded-full ${social.bgColor} ${social.hoverBg} ${social.textColor} ${social.textHoverColor} text-lg transform transition duration-300 hover:scale-125 hover:-rotate-12`}
                    >
                        {social.icon}
                    </a>
                ))}
            </div>

            {/* Copyright */}
            <div className="text-center text-gray-300 text-sm">
                <p>
                    &copy; {new Date().getFullYear()} All rights reserved by{" "}
                    <Link to="/" className="text-orange-400 font-semibold hover:underline">
                        Bill Buddy
                    </Link>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
