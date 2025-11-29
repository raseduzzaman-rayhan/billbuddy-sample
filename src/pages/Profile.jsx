import React from 'react';
import Logo from '../components/Logo';
import Navbar from '../components/Navbar';
import MyProfile from '../components/MyProfile';

const Profile = () => {
    return (
        <div className="min-h-screen bg-gradient-to-r from-black via-[#020024] to-[#010037]">
            <header className='flex justify-between items-center w-11/12 mx-auto'>
                <Logo></Logo>
                <Navbar></Navbar>
            </header>
            <main className='bg-blue-100 mx-auto w-96 p-10 rounded-2xl mt-2'>
                <MyProfile></MyProfile>
            </main>
        </div>
    );
};

export default Profile;