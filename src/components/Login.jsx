
import React, { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Login = () => {


    const { signIn } = use(AuthContext);

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        // console.log(form);
        const email = form.email.value;
        const password = form.password.value;
        // console.log({ email, password });

        // user sign in :
        signIn(email, password)
            .then((result) => {
                const user = result.user;
                console.log(user);
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage);
            })
    }

    return (
        <div className="border border-gray-300 rounded-md max-w-md w-full p-10">
            {/* Heading */}
            <h1 className="text-2xl font-bold text-gray-900 mb-5">Login</h1>

            <form onSubmit={handleLogin} className="flex flex-col space-y-3">
                {/* Username or Email */}
                <div>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                        placeholder="Enter Your Email"
                    />
                </div>

                {/* Password */}
                <div>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                        placeholder="Passowrd"
                    />
                </div>

                {/* Remember & Forgot Password */}
                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center space-x-2 text-gray-700">
                        <input
                            type="checkbox"
                            className="h-4 w-4 border border-gray-500 rounded-sm accent-orange-400"
                        />
                        <span>Remember Me</span>
                    </label>

                    <button
                        type="button"
                        className="text-orange-400 hover:text-orange-500 font-normal text-sm hover:underline cursor-pointer"
                    >
                        Forgot Password
                    </button>
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    className="w-full bg-orange-400 hover:bg-orange-500 text-white font-medium text-[16px] rounded-sm py-3 transition-all duration-200"
                >
                    Login
                </button>
            </form>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-700 mt-6">
                Don’t have an account?{" "}
                <NavLink
                    to="/register"
                    className="text-orange-400 font-medium hover:text-orange-500 hover:underline"
                >
                    Create an account
                </NavLink>
            </p>
        </div>

    );
};

export default Login;
