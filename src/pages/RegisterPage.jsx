import React from "react";
import SocialButtons from "../components/SocialButtons";
import Navbar from "../components/Navbar";
import Logo from "../components/Logo";
import Register from "../components/Register";

const RegisterPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Navbar Section  */}
            <header className="w-full px-6 pt-2 flex justify-between items-center">
                <Logo />
                <Navbar />
            </header>

            {/* Main Login Content */}
            <main className="flex flex-col justify-center items-center px-4 py-10">
                {/* Login Form */}
                <Register></Register>

                {/* Divider */}
                <div className="flex items-center my-8 w-full max-w-sm">
                    <div className="flex-grow h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-80"></div>
                    <span className="px-4 text-gray-700 text-sm font-medium">Or</span>
                    <div className="flex-grow h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-80"></div>
                </div>

                {/* Social Login Buttons */}
                <SocialButtons />

            </main>
        </div>
    );
};


export default RegisterPage;