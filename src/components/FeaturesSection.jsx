import React from 'react';
import { BicepsFlexed, CheckCircle2, HeartPulse } from 'lucide-react';

const FeaturesSection = () => {
    return (
        <section className="w-full bg-[#f8faff] py-24 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue leading-tight">
                        We Offer Something For <br /> Everybody
                    </h2>
                </div>

                <div className="flex flex-col gap-24">

                    {/* Row 1 */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        {/* Text Content */}
                        <div className="bg-white p-10 lg:p-14 rounded-[2.5rem] shadow-xl shadow-blue-900/5 relative">
                            <div className="mb-6 relative w-fit">
                                <BicepsFlexed size={48} className="text-fitness-dark-blue stroke-[1.2]" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-fitness-lime rounded-full" />
                            </div>

                            <h3 className="text-3xl lg:text-4xl font-bold text-fitness-dark-blue mb-6 leading-tight">
                                Crush any strength program with our suite of strength equipment
                            </h3>

                            <ul className="flex flex-col gap-4 mb-10">
                                {[
                                    "Fully fitted powerlifting and strongman section",
                                    "Olympic lifting platforms, weights, and bars",
                                    "Dumbells ranging 5lbs-250lbs"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-gray-600 font-medium text-sm lg:text-base">
                                        <CheckCircle2 className="text-blue-600 fill-blue-50 shrink-0" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="w-full h-px bg-gray-100 mb-8" />

                            <button className="bg-fitness-lime text-fitness-dark-blue font-bold px-10 py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-fitness-lime/30">
                                Join Now
                            </button>
                        </div>

                        {/* Image */}
                        <div className="relative h-[500px] lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="https://i.pinimg.com/736x/7f/6f/44/7f6f44f72ad08d52f1b44c8752bbb152.jpg"
                                alt="Strength Equipment"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                        {/* Image (Order 2 on mobile, Order 1 on desktop) */}
                        <div className="relative h-[500px] lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl order-2 lg:order-1">
                            <img
                                src="https://i.pinimg.com/736x/e8/65/5f/e8655f4586569a9899f9b16b72fa91c3.jpg"
                                alt="Personal Trainer"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Text Content (Order 1 on mobile, Order 2 on desktop) */}
                        <div className="bg-white p-10 lg:p-14 rounded-[2.5rem] shadow-xl shadow-blue-900/5 relative order-1 lg:order-2">
                            <div className="mb-6 relative w-fit">
                                <HeartPulse size={48} className="text-fitness-dark-blue stroke-[1.2]" />
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-fitness-lime rounded-full" />
                            </div>

                            <h3 className="text-3xl lg:text-4xl font-bold text-fitness-dark-blue mb-6 leading-tight">
                                Be guided every step of the way with one of our world class coaches
                            </h3>

                            <ul className="flex flex-col gap-4 mb-10">
                                {[
                                    "Weightloss",
                                    "Competitive CrossFit",
                                    "Powerlifting"
                                ].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3 text-gray-600 font-medium text-sm lg:text-base">
                                        <CheckCircle2 className="text-blue-600 fill-blue-50 shrink-0" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="w-full h-px bg-gray-100 mb-8" />

                            <button className="bg-fitness-lime text-fitness-dark-blue font-bold px-10 py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-fitness-lime/30">
                                Join Now
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
