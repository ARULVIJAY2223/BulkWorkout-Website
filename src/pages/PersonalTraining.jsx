import React from 'react';
import { BicepsFlexed, Timer, Dumbbell, Play, Clock, Star, Target, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import TestimonialSection from '../components/TestimonialSection';
import FooterSection from '../components/FooterSection';

const PersonalTraining = () => {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar activePage="Programs" theme="light" />

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl lg:text-7xl font-medium text-fitness-dark-blue mb-4 tracking-[-0.02em]">
                    Personal <span className="font-light">Training</span>
                </h1>
                <p className="text-gray-500 max-w-xl mb-12">
                    It's a long established fact that a reader will be distracted by the readable content
                </p>

                {/* Features Icons */}
                <div className="flex gap-12 mb-12">
                    <div className="flex gap-3">
                        <div className="bg-fitness-lime/20 p-2 rounded-full h-fit">
                            <BicepsFlexed size={24} className="text-fitness-dark-blue stroke-[1.5]" />
                        </div>
                        <div>
                            <span className="text-xs text-gray-400 font-bold block mb-0.5">01</span>
                            <span className="text-fitness-blue font-bold text-sm">Power Up</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-fitness-lime/20 p-2 rounded-full h-fit">
                            <Timer size={24} className="text-fitness-dark-blue stroke-[1.5]" />
                        </div>
                        <div>
                            <span className="text-xs text-gray-400 font-bold block mb-0.5">02</span>
                            <span className="text-fitness-blue font-bold text-sm">Be Flexible</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-fitness-lime/20 p-2 rounded-full h-fit">
                            <Dumbbell size={24} className="text-fitness-dark-blue stroke-[1.5]" />
                        </div>
                        <div>
                            <span className="text-xs text-gray-400 font-bold block mb-0.5">03</span>
                            <span className="text-fitness-blue font-bold text-sm">Super Body Toning</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Left Column: Video & Content */}
                    <div className="lg:col-span-8 flex flex-col gap-12">
                        {/* Video Thumbnail */}
                        <div className="relative w-full aspect-video rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                                alt="Personal Training Video"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                    <Play size={20} className="fill-black text-black ml-1" />
                                </div>
                            </div>
                        </div>

                        {/* Content Sections */}
                        <div className="flex flex-col gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-fitness-dark-blue mb-4">What is this class about?</h3>
                                <p className="text-gray-500 leading-relaxed mb-4">
                                    Pretium sed tempor vestibulum sit urna. Potenti purus sodales in enim nunc. In et auctor fusce sit donec condimentum. Diam ultrices enim nunc ornare id aliquet sed arcu commodo. Aliquam morbi fermentum amet dui ullamcorper praesent elit. Viverra nam massa cursus leo blandit eget eu. Tempor enim neque metus nunc sodales at eros. Malesuada placerat vestibulum amet sit tempor mi dignissim. Feugiat nullam urna gravida vulputate mi eleifend laoreet.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-fitness-dark-blue mb-4">Is this the right fitness class for me?</h3>
                                <p className="text-gray-500 leading-relaxed mb-4">
                                    Viverra urna imperdiet non malesuada. In massa id tellus natoque augue in et, et. Suspendisse feugiat <span className="text-blue-600 font-bold cursor-pointer hover:underline">scelerisque</span> et, viverra urna imperdiet.Vitae interdum quis lacus ut viverra.
                                </p>
                                <ul className="list-decimal list-inside text-gray-500 leading-relaxed space-y-2 ml-2">
                                    <li>Enim eu turpis egestas pretium aenean pharetra magna ac placerat.</li>
                                    <li>Nunc semper velit netus donec commodo.</li>
                                    <li>Lacus hendrerit aliquam habitant eget faucibus venenatis turpis</li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-fitness-dark-blue mb-4">How can I take a trial class?</h3>
                                <p className="text-gray-500 leading-relaxed">
                                    Diam ultrices enim nunc ornare id aliquet sed arcu commodo. Aliquam morbi fermentum amet dui ullamcorper praesent elit. Viverra nam massa cursus leo blandit eget eu. Tempor enim neque metus nunc sodales at eros. Malesuada placerat vestibulum amet sit tempor mi dignissim. Feugiat nullam urna gravida vulputate mi eleifend laoreet.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Details Card */}
                    <div className="lg:col-span-4 sticky top-32">
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                            <h3 className="text-xl font-bold text-fitness-dark-blue mb-2">Details Program</h3>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                It's a long established fact that a reader will be distracted by the readable content
                            </p>

                            <div className="flex flex-col gap-6 mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <Clock size={20} className="text-blue-600" />
                                    </div>
                                    <div className="flex gap-1 text-sm">
                                        <span className="text-gray-400">Duration:</span>
                                        <span className="font-bold text-fitness-dark-blue">60 minutes</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <Star size={20} className="text-blue-600" />
                                    </div>
                                    <div className="flex gap-1 text-sm">
                                        <span className="text-gray-400">Intensity:</span>
                                        <span className="font-bold text-fitness-dark-blue">High</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <Target size={20} className="text-blue-600" />
                                    </div>
                                    <div className="flex gap-1 text-sm">
                                        <span className="text-gray-400">Fitness Level:</span>
                                        <span className="font-bold text-fitness-dark-blue">Intermediate</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <Calendar size={20} className="text-blue-600" />
                                    </div>
                                    <div className="flex gap-1 text-sm">
                                        <span className="text-gray-400">Schedule:</span>
                                        <span className="font-bold text-fitness-dark-blue">Monday, Friday</span>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity">
                                Book a Class
                            </button>
                        </div>
                    </div>

                </div>
            </main>

            <TestimonialSection />
            <FooterSection />
        </div>
    );
};

export default PersonalTraining;
