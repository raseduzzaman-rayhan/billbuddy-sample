import React from 'react';
import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import BillsPage from '../pages/BillsPage';
import Profile from '../pages/Profile';
import FAQ from '../pages/FAQ';
import BillDetails from '../pages/BillDetails';


const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                path: "/",
                Component: Home
            },
            {
                path: "/my-bills",
                Component: BillsPage
            },
            {
                path: "/bill-deatils/:id",
                Component: BillDetails
            },
            {
                path: "/faq",
                Component: FAQ
            },
            {
                path: "/profile",
                Component: Profile
            },
             {
                path: "/login",
                Component: LoginPage
            },
            {
                path: "/register",
                Component: RegisterPage
            },
        ]
    }

]);

export default router;