import React, { useState } from 'react';
import { BicepsFlexed, Heart, Sparkles, Play, Star, ArrowRight, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';
import aboutimg from '../assets/about.png'

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue overflow-x-hidden">
            {/* Hero Section */}
            <div className="bg-fitness-blue text-white relative overflow-visible">
                <Navbar activePage="About Us" theme="dark" />

                <div className="max-w-7xl mx-auto px-6 pt-12 pb-32 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center">

                        {/* Text Content */}
                        <div className="w-full lg:w-1/2 space-y-12 z-20">
                            <div>
                                <div className="inline-block px-6 py-2 rounded-full border border-white/20 text-fitness-lime text-sm font-medium mb-8">
                                    About Me
                                </div>
                                <h1 className="text-6xl lg:text-[5.5rem] font-bold leading-[1.1] mb-8">
                                    Hi, I'm Adison, <br />
                                    your personal <span className="font-light">trainer</span>
                                </h1>
                            </div>

                            <div className="space-y-6 max-w-md">
                                <h3 className="text-2xl font-bold">What's my story?</h3>
                                <p className="text-blue-100 leading-relaxed text-lg opacity-80">
                                    Consectetur adipiscing elit. Odio amet egestasolm dignissim eu nunc. Id pulvinar enim volutpat tellus. Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et.
                                </p>
                            </div>
                        </div>

                        {/* Hero Image & Stats */}
                        <div className="w-full lg:w-1/2 relative h-[600px] lg:h-[800px] flex items-end justify-end mt-12 lg:mt-0 lg:absolute lg:right-0 lg:bottom-0">

                            {/* Decorative Circle */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/10 rounded-full pointer-events-none" />

                            {/* Trainer Image (Absolute positioning to break container) */}
                            <div className="relative z-10 w-full h-full flex items-end justify-end">
                                <img
                                    src={aboutimg}
                                    alt="Adison Personal Trainer"
                                    className="h-full w-auto object-contain object-bottom max-w-none"
                                />
                            </div>

                            {/* Stat Card 1 - Experience */}
                            <div className="absolute top-[30%] right-[10%] bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-white shadow-xl z-20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                        <Play size={20} fill="white" className="ml-1" />
                                    </div>
                                    <div>
                                        <h4 className="text-4xl font-bold">120+</h4>
                                        <p className="text-sm text-blue-100 font-medium">Years of experience</p>
                                    </div>
                                </div>
                            </div>

                            {/* Stat Card 2 - Classes */}
                            <div className="absolute bottom-[20%] left-[10%] bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-white shadow-xl z-20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                        <Play size={20} fill="white" className="ml-1" />
                                    </div>
                                    <div>
                                        <h4 className="text-4xl font-bold">1.400+</h4>
                                        <p className="text-sm text-blue-100 font-medium">Classes taught</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Core Values Section */}
            <div className="py-24 lg:py-32 px-6 bg-white">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-24">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-6">My Core Work Values</h2>
                        <p className="text-gray-500 text-lg">
                            Consectetur adipiscing elit. Odio amet egestasolm dignissim eu nunc. Id pulvinar enim volutpat tellus.
                        </p>
                    </div>

                    <div className="space-y-24 lg:space-y-32">

                        {/* Value 1: Commitment */}
                        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
                            <div className="flex-1">
                                <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-8 text-fitness-dark-blue">
                                        <BicepsFlexed size={32} strokeWidth={1.5} />
                                        <div className="absolute w-3 h-3 bg-fitness-lime rounded-full mt-6 ml-6" />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-6">Commitment</h3>
                                    <p className="text-gray-500 leading-relaxed text-lg">
                                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et.
                                    </p>
                                </div>
                            </div>
                            <div className="flex-1 w-full">
                                <div className="rounded-[2.5rem] overflow-hidden aspect-[4/3]">
                                    <img
                                        src="https://images.unsplash.com/photo-1517931524326-bdd55a541177?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                        alt="Commitment"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Value 2: Motivation */}
                        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                            <div className="flex-1 w-full">
                                <div className="rounded-[2.5rem] overflow-hidden aspect-[4/3]">
                                    <img
                                        src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                        alt="Motivation"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-8 text-fitness-dark-blue">
                                        <Heart size={32} strokeWidth={1.5} />
                                        <div className="absolute w-3 h-3 bg-fitness-lime rounded-full mt-6 ml-6" />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-6">Motivation</h3>
                                    <p className="text-gray-500 leading-relaxed text-lg">
                                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Value 3: Passion */}
                        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-24">
                            <div className="flex-1">
                                <div className="bg-white p-12 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-100 relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-8 text-fitness-dark-blue">
                                        <Sparkles size={32} strokeWidth={1.5} />
                                        <div className="absolute w-3 h-3 bg-fitness-lime rounded-full mt-6 ml-6" />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-6">Passion</h3>
                                    <p className="text-gray-500 leading-relaxed text-lg">
                                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et.
                                    </p>
                                </div>
                            </div>
                            <div className="flex-1 w-full">
                                <div className="rounded-[2.5rem] overflow-hidden aspect-[4/3]">
                                    <img
                                        src="https://i.pinimg.com/736x/bf/0e/e4/bf0ee47f21e34a86ee5b50891aeb1856.jpg"
                                        alt="Passion"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Testimonials Section (Custom for About Page based on screenshot) */}
            <div className="bg-gray-50 py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block px-4 py-2 rounded-full border border-gray-200 bg-white text-fitness-blue text-sm font-medium mb-8">
                        Review
                    </div>
                    <h2 className="text-4xl lg:text-6xl font-bold mb-16 leading-tight">
                        What Our Happy <br /> Clients Say
                    </h2>

                    <div className="relative">
                        <div className="absolute -top-12 -left-4 lg:-left-12 text-gray-200">
                            <span className="text-[10rem] leading-none font-serif opacity-50">“</span>
                        </div>

                        <div className="space-y-8 relative z-10">
                            <p className="text-sm text-gray-400 tracking-wider uppercase font-medium">Member Review</p>
                            <p className="text-2xl lg:text-4xl font-medium leading-relaxed text-fitness-dark-blue">
                                Eget aliquet sit at lacinia. Magna consequat consectetur maecenas amet sagittis mi. Mattis cursus dolor amet quam commodo amet in sed dui. Risus risus sed sed lectus.
                            </p>

                            <div className="flex flex-col items-center gap-4 mt-8">
                                <div className="w-16 h-16 rounded-full overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                                        alt="Davis Rosser"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="text-center">
                                    <h4 className="font-bold text-lg">Davis Rosser</h4>
                                    <p className="text-gray-500 text-sm">Member</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-center gap-4 mt-8">
                                <button className="p-3 rounded-full border border-gray-200 hover:bg-white hover:shadow-md transition-all text-gray-400 hover:text-fitness-dark-blue">
                                    <ArrowLeft size={20} />
                                </button>
                                <div className="flex gap-2">
                                    <div className="w-6 h-2 bg-fitness-blue rounded-full"></div>
                                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                    <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                </div>
                                <button className="p-3 rounded-full border border-gray-200 hover:bg-white hover:shadow-md transition-all text-gray-400 hover:text-fitness-dark-blue">
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <FooterSection />
        </div>
    );
};

export default AboutUs;
