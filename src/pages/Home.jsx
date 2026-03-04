import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import MembershipSection from '../components/MembershipSection';
import TestimonialSection from '../components/TestimonialSection';
import FooterSection from '../components/FooterSection';

const Home = () => {
    return (
        <div className="min-h-screen bg-fitness-blue overflow-x-hidden">
            <Navbar />
            <HeroSection />
            <FeaturesSection />
            <MembershipSection />
            <TestimonialSection />
            <FooterSection />
        </div>
    );
};

export default Home;
