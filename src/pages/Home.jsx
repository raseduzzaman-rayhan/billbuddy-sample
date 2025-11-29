import React from 'react';
import BannerSection from './BannerSection';
import StatsSection from './StatsSection';
import Testimonials from '../components/Testimonials';
import HeroSection from '../components/HeroSection';


const Home = () => {
    return (
        <main>
            <section className=''>
                <BannerSection />
            </section>
            <section className=''>
                <HeroSection />
            </section>
            <section className=''>
                <Testimonials />
            </section>
            <section className=''>
                <StatsSection />
            </section>
        </main>
    );
};

export default Home;