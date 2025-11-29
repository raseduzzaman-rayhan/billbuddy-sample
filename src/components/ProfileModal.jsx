import React from "react";

const ProfileModal = ({ user, isOpen, onClose, onLogout }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            {/* Modal Content */}
            <div className="bg-white dark:bg-gray-900 w-11/12 md:w-96 rounded-2xl shadow-lg p-6 relative animate-fadeIn">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                >
                    ✕
                </button>

                {/* Profile Picture */}
                <div className="flex flex-col items-center">
                    <img
                        src={user?.photoURL || "https://i.ibb.co/FYzZ9zG/user-avatar.png"}
                        alt="Profile"
                        className="w-20 h-20 rounded-full border-4 border-blue-500 mb-3"
                    />
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                        {user?.displayName || "User Name"}
                    </h2>
                    <p className="text-gray-500 text-sm">{user?.email || "user@email.com"}</p>
                </div>

                {/* Divider */}
                <hr className="my-4 border-gray-300 dark:border-gray-700" />

                {/* Extra Info */}
                <div className="space-y-2 text-gray-700 dark:text-gray-200">
                    <p>
                        <span className="font-semibold">Account Type:</span> Regular User
                    </p>
                    <p>
                        <span className="font-semibold">Balance:</span> ৳{user?.balance || 2500}
                    </p>
                    <p>
                        <span className="font-semibold">Member Since:</span>{" "}
                        {user?.createdAt || "Jan 2024"}
                    </p>
                </div>

                {/* Logout Button */}
                <div className="mt-6">
                    <button
                        onClick={onLogout}
                        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;

