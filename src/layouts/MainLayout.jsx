import React from 'react';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';


const MainLayout = () => {
    return (
        <div className='bg-gray-900'>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;