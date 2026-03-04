import React from 'react';
import { ArrowRight, Activity, Zap, BicepsFlexed, Dumbbell, User } from 'lucide-react';
import { Apple } from 'lucide-react'; // Using Apple icon for Apple Watch
import HERO_IMAGE from "../assets/hero.png";

// Using a high-quality fitness image from Unsplash
const HeroSection = () => {
    return (
        <div className="relative w-full max-w-7xl mx-auto px-6 pt-10 pb-0">
            <div className="flex flex-col lg:flex-row items-center">

                {/* Left Content */}
                <div className="w-full lg:w-1/2 z-10 flex flex-col gap-8">
                    <h1 className="text-5xl lg:text-7xl font-medium leading-tight text-white tracking-tight">
                        For Your <span className="font-bold">Health</span> <br />
                        and <span className="font-bold">Fitness Goals</span> <br />
                        in No Time
                    </h1>

                    <p className="text-gray-300 text-lg leading-relaxed max-w-lg">
                        It doesn't matter if your goal is to get stronger, burn fat, or to
                        just stay fit our world class coaches will guide you every step of the way.
                    </p>

                    <button className="bg-fitness-lime text-black font-bold px-8 py-4 rounded-full w-fit hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-fitness-lime/20 cursor-pointer">
                        Book a Class
                    </button>

                    <div className="mt-8 flex flex-col gap-4">
                        <p className="text-sm font-medium text-gray-400">Supported by:</p>
                        <div className="flex flex-wrap items-center gap-8 opacity-60">
                            {/* Nike Logo */}
                            <svg className="h-6 w-auto fill-current text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M21 8.25c-9.75 4.5-13.5 10.5-13.5 10.5 5.25-2.25 12-2.25 22.5-6-3.75 5.25-10.5 9-19.5 9-4.5 0-7.5-1.5-9-3 3-3.75 9-8.25 19.5-10.5z" />
                            </svg>

                            {/* Esprit Logo - Stylized Text */}
                            <h3 className="text-xl tracking-[0.2em] font-light text-white font-sans scale-x-110">ESPRIT</h3>

                            {/* Apple Watch Logo */}
                            <div className="flex items-center gap-1 text-white">
                                <Apple size={22} fill="white" className="mb-1" />
                                <span className="font-semibold text-xl tracking-tight">WATCH</span>
                            </div>

                            {/* New Balance Logo */}
                            <div className="flex items-center gap-1 text-white italic">
                                <span className="text-3xl font-bold -skew-x-12 tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>NB</span>
                                <div className="flex flex-col leading-none -ml-1">
                                    <span className="text-[8px] font-bold uppercase tracking-wider">new</span>
                                    <span className="text-[8px] font-bold uppercase tracking-wider">balance</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Content (Image & Effects) */}
                <div className="w-full lg:w-1/2 relative mt-12 lg:mt-0 flex justify-center lg:justify-end">

                    {/* Swirl Effect SVG (Background) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] z-0 pointer-events-none opacity-80">
                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full animate-pulse-slow">
                            <path fill="none" stroke="#B2F35F" strokeWidth="0.8"
                                d="M 20,100 C 20,150 180,150 180,100 C 180,50 50,50 50,120 C 50,160 150,160 150,90"
                                className="blur-[1px]"
                            />
                            <path fill="none" stroke="#B2F35F" strokeWidth="0.5"
                                d="M 30,110 C 30,160 170,140 170,100 C 170,60 60,60 60,110"
                                className="blur-[0.5px]"
                            />
                        </svg>
                    </div>

                    {/* Man Image */}
                    <div className="relative z-10 w-[90%] lg:w-[80%] aspect-[3/4] mask-image-gradient">
                        <img
                            src={HERO_IMAGE}
                            alt="Fitness Model"
                            className="w-full h-full object-cover object-top rounded-3xl lg:rounded-none drop-shadow-2xl mix-blend-normal mask-image-b"
                            style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
                        />
                    </div>

                    {/* Floating Glass Cards */}
                    {/* Muscle Rate - Blue Glass */}
                    <div className="absolute top-20 right-0 lg:-right-4 bg-[#234ca2]/90 backdrop-blur-md border border-white/10 p-5 pr-8 rounded-2xl flex flex-col items-start gap-1 shadow-2xl z-20 animate-float">
                        <div className="mb-1 relative">
                            <BicepsFlexed className="text-white fill-transparent font-light" size={28} strokeWidth={1.5} />
                            <div className="absolute -bottom-0 -right-0 w-2 h-2 bg-fitness-lime rounded-full border border-[#234ca2]" />
                        </div>
                        <p className="text-[10px] text-gray-300 uppercase tracking-wide font-medium">Muscle Rate</p>
                        <p className="text-xl font-bold text-white">2.861</p>
                    </div>

                    {/* Heart Rate - Dark Glass */}
                    <div className="absolute bottom-20 left-10 lg:left-24 bg-[#343434]/40 backdrop-blur-xl border border-white/10 p-5 pr-8 rounded-2xl flex flex-col items-start gap-1 shadow-2xl z-20 animate-float-delayed">
                        <div className="mb-1 relative">
                            <Activity className="text-white" size={28} strokeWidth={1.5} />
                            <div className="absolute -bottom-0 -right-0 w-2 h-2 bg-fitness-lime rounded-full border border-gray-800" />
                        </div>
                        <p className="text-[10px] text-gray-300 uppercase tracking-wide font-medium">Heart Rate</p>
                        <p className="text-xl font-bold text-white">9281 bpm</p>
                    </div>

                </div>
            </div>

            {/* Bottom Features Overlay */}
            <div className="relative w-full max-w-7xl mx-auto z-30 px-6 mt-24 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

                    {/* Feature Cards Container - Spans 9 columns */}
                    <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 bg-white rounded-[2.5rem] overflow-hidden shadow-2xl">

                        {/* Card 1 */}
                        <div className="p-8 px-6 lg:px-8 flex flex-col gap-4 border-r border-gray-100 last:border-0 group hover:bg-fitness-lime transition-all duration-300">
                            <div className="relative w-fit">
                                <BicepsFlexed size={32} className="text-black stroke-[1.5]" />
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                            </div>
                            <h3 className="text-lg font-bold text-black mt-2">Personal Training</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-black/70 transition-colors">
                                It's a long established fact that a reader will be distracted by the readable content.
                            </p>
                            <a href="#" className="flex items-center gap-2 text-xs font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                                Learn More
                                <span className="bg-[#11468F] text-white rounded-full p-0.5">
                                    <ArrowRight size={12} />
                                </span>
                            </a>
                        </div>

                        {/* Card 2 */}
                        <div className="p-8 px-6 lg:px-8 flex flex-col gap-4 border-r border-gray-100 last:border-0 group hover:bg-fitness-lime transition-all duration-300">
                            <div className="relative w-fit">
                                <Dumbbell size={32} className="text-black stroke-[1.5]" />
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                            </div>
                            <h3 className="text-lg font-bold text-black mt-2">Workout Programs</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-black/70 transition-colors">
                                It's a long established fact that a reader will be distracted by the readable content.
                            </p>
                            <a href="#" className="flex items-center gap-2 text-xs font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                                Learn More
                                <span className="bg-[#11468F] text-white rounded-full p-0.5">
                                    <ArrowRight size={12} />
                                </span>
                            </a>
                        </div>

                        {/* Card 3 */}
                        <div className="p-8 px-6 lg:px-8 flex flex-col gap-4 group hover:bg-fitness-lime transition-all duration-300">
                            <div className="relative w-fit">
                                <User size={32} className="text-black stroke-[1.5]" />
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                            </div>
                            <h3 className="text-lg font-bold text-black mt-2">Program & Diet</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed group-hover:text-black/70 transition-colors">
                                It's a long established fact that a reader will be distracted by the readable content.
                            </p>
                            <a href="#" className="flex items-center gap-2 text-xs font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                                Learn More
                                <span className="bg-[#11468F] text-white rounded-full p-0.5">
                                    <ArrowRight size={12} />
                                </span>
                            </a>
                        </div>

                    </div>

                    {/* Side Text - Spans 3 columns */}
                    <div className="lg:col-span-3 flex flex-col justify-center text-white pl-4">
                        <h2 className="text-3xl xl:text-4xl font-bold leading-tight">
                            Training <br /> Program For <br /> You
                        </h2>
                        <p className="text-gray-300 text-xs xl:text-sm mt-4 leading-relaxed opacity-90">
                            Starting a fitness routine can be intimidating, but it helps to have an idea of what to expect before joining any class.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default HeroSection;
