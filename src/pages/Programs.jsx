import React from 'react';
import { ArrowRight, BicepsFlexed, Dumbbell, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FaqSection from '../components/FaqSection';
import TestimonialSection from '../components/TestimonialSection';
import FooterSection from '../components/FooterSection';

const Programs = () => {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar activePage="Programs" theme="light" />

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="bg-blue-50 text-blue-600 font-bold px-6 py-2 rounded-full text-sm mb-6 border border-blue-100">
                        Programs
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue leading-tight">
                        Browse Our Available <br /> Programs
                    </h1>
                </div>

                {/* Programs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Card 1 */}
                    <div className="p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-xl flex flex-col gap-6 group hover:bg-fitness-lime hover:shadow-2xl transition-all duration-300">
                        <div className="relative w-fit">
                            <BicepsFlexed size={40} className="text-black stroke-[1.5]" />
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                        </div>
                        <h3 className="text-2xl font-bold text-black">Personal Training</h3>
                        <p className="text-gray-500 leading-relaxed font-medium group-hover:text-black/70 transition-colors">
                            It's a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </p>
                        <Link to="/program/personal-training" className="flex items-center gap-2 text-sm font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                            Learn More
                            <span className="bg-[#11468F] text-white rounded-full p-1">
                                <ArrowRight size={14} />
                            </span>
                        </Link>
                    </div>

                    {/* Card 2 (Highlighted Green) */}
                    <div className="p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-xl flex flex-col gap-6 group hover:bg-fitness-lime hover:shadow-2xl transition-all duration-300 transform md:-translate-y-2">
                        <div className="relative w-fit">
                            <Dumbbell size={40} className="text-black stroke-[1.5]" />
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                        </div>
                        <h3 className="text-2xl font-bold text-black">Workout Programs</h3>
                        <p className="text-gray-500 leading-relaxed font-medium group-hover:text-black/70 transition-colors">
                            It's a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </p>
                        <a href="#" className="flex items-center gap-2 text-sm font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                            Learn More
                            <span className="bg-[#11468F] text-white rounded-full p-1">
                                <ArrowRight size={14} />
                            </span>
                        </a>
                    </div>

                    {/* Card 3 */}
                    <div className="p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-xl flex flex-col gap-6 group hover:bg-fitness-lime hover:shadow-2xl transition-all duration-300">
                        <div className="relative w-fit">
                            <User size={40} className="text-black stroke-[1.5]" />
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity" />
                        </div>
                        <h3 className="text-2xl font-bold text-black">Program & Diet</h3>
                        <p className="text-gray-500 leading-relaxed font-medium group-hover:text-black/70 transition-colors">
                            It's a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </p>
                        <a href="#" className="flex items-center gap-2 text-sm font-bold text-black mt-auto pt-4 cursor-pointer hover:gap-3 transition-all">
                            Learn More
                            <span className="bg-[#11468F] text-white rounded-full p-1">
                                <ArrowRight size={14} />
                            </span>
                        </a>
                    </div>

                </div>
            </main>

            <FaqSection />
            <TestimonialSection />
            <FooterSection />
        </div>
    );
};

export default Programs;
