import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const MembershipSection = () => {
    return (
        <section className="w-full bg-white py-24 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Header */}
                <span className="bg-blue-50 text-blue-600 font-bold px-6 py-2 rounded-full text-sm mb-6">
                    Membership
                </span>
                <h2 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue text-center leading-tight mb-16 max-w-3xl">
                    Crushing your health and fitness goals starts here...
                </h2>

                {/* Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">

                    {/* Free Plan */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 flex flex-col hover:scale-105 transition-all duration-300 group hover:bg-[#11468F]">
                        <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-4xl font-bold text-black group-hover:text-white transition-colors">$0</span>
                            <span className="text-gray-400 font-medium group-hover:text-blue-200 transition-colors">/Month</span>
                        </div>
                        <h3 className="text-xl font-bold text-blue-600 mb-8 group-hover:text-white transition-colors">Free Plan</h3>

                        <ul className="flex flex-col gap-6 mb-10 flex-grow">
                            {[
                                "1 classes per month",
                                "Access to online classes",
                                "10 health & fitness guides"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-600 text-[15px] font-medium group-hover:text-white transition-colors">
                                    <div className="bg-blue-50 rounded-full p-0.5 shrink-0 group-hover:bg-blue-400/30 transition-colors">
                                        <CheckCircle2 size={16} className="text-blue-600 group-hover:text-fitness-lime transition-colors" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity">
                            Purchase Plan
                        </button>
                    </div>

                    {/* Basic Plan (Highlighted) */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 flex flex-col md:-translate-y-4 hover:scale-105 transition-all duration-300 group hover:bg-[#11468F]">
                        <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-4xl font-bold text-black group-hover:text-white transition-colors">$149.00</span>
                            <span className="text-gray-400 font-medium group-hover:text-blue-200 transition-colors">/Month</span>
                        </div>
                        <h3 className="text-xl font-bold text-blue-600 mb-8 group-hover:text-white transition-colors">Basic Plan</h3>

                        <ul className="flex flex-col gap-6 mb-10 flex-grow">
                            {[
                                "8 classes per month",
                                "All in basic package",
                                "1-on-1 personal trainning"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-600 text-[15px] font-medium group-hover:text-white transition-colors">
                                    <div className="bg-blue-50 rounded-full p-0.5 shrink-0 group-hover:bg-blue-400/30 transition-colors">
                                        <CheckCircle2 size={16} className="text-blue-600 group-hover:text-fitness-lime transition-colors" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity">
                            Purchase Plan
                        </button>
                    </div>

                    {/* Professional Plan */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 flex flex-col hover:scale-105 transition-all duration-300 group hover:bg-[#11468F]">
                        <div className="flex items-baseline gap-1 mb-2">
                            <span className="text-4xl font-bold text-black group-hover:text-white transition-colors">$289.00</span>
                            <span className="text-gray-400 font-medium group-hover:text-blue-200 transition-colors">/Month</span>
                        </div>
                        <h3 className="text-xl font-bold text-blue-600 mb-8 group-hover:text-white transition-colors">Professional Plan</h3>

                        <ul className="flex flex-col gap-6 mb-10 flex-grow">
                            {[
                                "20 classes per month",
                                "All in Intermediate package",
                                "Access to my online tutorials"
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3 text-gray-600 text-[15px] font-medium group-hover:text-white transition-colors">
                                    <div className="bg-blue-50 rounded-full p-0.5 shrink-0 group-hover:bg-blue-400/30 transition-colors">
                                        <CheckCircle2 size={16} className="text-blue-600 group-hover:text-fitness-lime transition-colors" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity">
                            Purchase Plan
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MembershipSection;
