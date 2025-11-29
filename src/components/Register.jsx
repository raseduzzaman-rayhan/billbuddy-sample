import React, { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Register = () => {

    const { createUser, setUser } = use(AuthContext);

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        console.log(form);
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log({ name, email, password });

        createUser(email, password)
            .then((result) => {
                const user = result.user;
                // console.log(user);
                setUser(user);
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorMessage);
            });
    }

    return (

        <div className="border border-gray-300 rounded-md max-w-md w-full p-10">
            {/* Heading */}
            <h1 className="text-2xl font-bold text-gray-900 mb-5">
                Create an account
            </h1>

            <form onSubmit={handleRegister} className="flex flex-col space-y-3">
                <input
                    id="yourName"
                    name="name"
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="userName"
                    type="text"
                    name="userName"
                    placeholder="User Name"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="userEmail"
                    type="text"
                    name="email"
                    placeholder="Enter Your Email"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Passowrd"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm Passowrd"
                    className="w-full border-b border-gray-300 focus:border-orange-400 outline-none text-gray-900 py-2 text-[15px]"
                />
                <button
                    type="submit"
                    className="w-full bg-orange-400 hover:bg-orange-500 text-white font-medium text-[16px] rounded-sm py-3 transition-all duration-200"
                >
                    Create an account
                </button>
            </form>

            <p className="text-center text-sm text-gray-700 mt-6">
                Already have an account?{" "}

                <NavLink
                    to="/login"
                    className="text-orange-400 font-medium hover:text-orange-500 hover:underline"
                >
                    Login
                </NavLink>
            </p>
        </div>

    );
};

export default Register;