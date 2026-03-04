import React, { useState } from 'react';
import { Check, X, Info, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TestimonialSection from '../components/TestimonialSection';
import FooterSection from '../components/FooterSection';

const Membership = () => {
    const [selectedPlan, setSelectedPlan] = useState('Basic'); // 'Free', 'Basic', 'Professional'

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar activePage="Membership" theme="light" />

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="bg-blue-50 text-blue-600 font-bold px-6 py-2 rounded-full text-sm mb-6 border border-blue-100">
                        Membership
                    </span>
                    <h1 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue leading-tight max-w-2xl">
                        Compare Our Plans and Find Yours
                    </h1>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-32">

                    {/* Free Plan */}
                    <div
                        onClick={() => setSelectedPlan('Free')}
                        className={`p-10 rounded-[2.5rem] shadow-xl flex flex-col gap-6 cursor-pointer transition-all duration-300 ${selectedPlan === 'Free'
                            ? 'bg-[#11468F] shadow-2xl transform lg:-translate-y-4 relative z-10'
                            : 'bg-white border border-gray-100 hover:scale-105'
                            }`}
                    >
                        <div className={`flex items-baseline gap-1 ${selectedPlan === 'Free' ? 'text-white' : 'text-fitness-dark-blue'}`}>
                            <span className="text-4xl font-bold">$0</span>
                            <span className={`font-medium ${selectedPlan === 'Free' ? 'text-blue-200' : 'text-gray-400'}`}>/Month</span>
                        </div>
                        <h3 className={`text-xl font-bold ${selectedPlan === 'Free' ? 'text-white' : 'text-blue-600'}`}>Free Plan</h3>
                        <p className={`text-sm leading-relaxed mb-4 ${selectedPlan === 'Free' ? 'text-blue-100' : 'text-gray-500'}`}>
                            It's a long established fact that a reader will be distracted by the readable content
                        </p>
                        <Link to="/membership/free-plan" className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity block text-center">
                            Purchase Plan
                        </Link>
                    </div>

                    {/* Basic Plan */}
                    <div
                        onClick={() => setSelectedPlan('Basic')}
                        className={`p-10 rounded-[2.5rem] shadow-xl flex flex-col gap-6 cursor-pointer transition-all duration-300 ${selectedPlan === 'Basic'
                            ? 'bg-[#11468F] shadow-2xl transform lg:-translate-y-4 relative z-10'
                            : 'bg-white border border-gray-100 hover:scale-105'
                            }`}
                    >
                        <div className={`flex items-baseline gap-1 ${selectedPlan === 'Basic' ? 'text-white' : 'text-fitness-dark-blue'}`}>
                            <span className="text-4xl font-bold">$149.00</span>
                            <span className={`font-medium ${selectedPlan === 'Basic' ? 'text-blue-200' : 'text-gray-400'}`}>/Month</span>
                        </div>
                        <h3 className={`text-xl font-bold ${selectedPlan === 'Basic' ? 'text-white' : 'text-blue-600'}`}>Basic Plan</h3>
                        <p className={`text-sm leading-relaxed mb-4 ${selectedPlan === 'Basic' ? 'text-blue-100' : 'text-gray-500'}`}>
                            It's a long established fact that a reader will be distracted by the readable content
                        </p>
                        <Link to="/membership/basic-plan" className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity block text-center">
                            Purchase Plan
                        </Link>
                    </div>

                    {/* Professional Plan */}
                    <div
                        onClick={() => setSelectedPlan('Professional')}
                        className={`p-10 rounded-[2.5rem] shadow-xl flex flex-col gap-6 cursor-pointer transition-all duration-300 ${selectedPlan === 'Professional'
                            ? 'bg-[#11468F] shadow-2xl transform lg:-translate-y-4 relative z-10'
                            : 'bg-white border border-gray-100 hover:scale-105'
                            }`}
                    >
                        <div className={`flex items-baseline gap-1 ${selectedPlan === 'Professional' ? 'text-white' : 'text-fitness-dark-blue'}`}>
                            <span className="text-4xl font-bold">$289.00</span>
                            <span className={`font-medium ${selectedPlan === 'Professional' ? 'text-blue-200' : 'text-gray-400'}`}>/Month</span>
                        </div>
                        <h3 className={`text-xl font-bold ${selectedPlan === 'Professional' ? 'text-white' : 'text-blue-600'}`}>Professional Plan</h3>
                        <p className={`text-sm leading-relaxed mb-4 ${selectedPlan === 'Professional' ? 'text-blue-100' : 'text-gray-500'}`}>
                            It's a long established fact that a reader will be distracted by the readable content
                        </p>
                        <Link to="/membership/professional-plan" className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity block text-center">
                            Purchase Plan
                        </Link>
                    </div>
                </div>

                {/* Comparison Table */}
                <div className="w-full mb-24">
                    <h3 className="text-xl font-bold text-blue-600 mb-8">Overview</h3>

                    <div className="w-full overflow-x-auto p-4 -m-4">
                        <table className="w-full min-w-[800px] border-collapse">
                            <thead>
                                <tr className="text-left">
                                    <th className="p-4 w-1/4"></th>
                                    <th className={`p-4 w-1/4 text-center font-bold text-xl transition-all duration-300 ${selectedPlan === 'Free' ? 'text-[#11468F] opacity-100 scale-110' : 'text-gray-400 opacity-40'}`}>Free</th>
                                    <th className={`p-4 w-1/4 text-center font-bold text-xl transition-all duration-300 ${selectedPlan === 'Basic' ? 'text-[#11468F] opacity-100 scale-110' : 'text-gray-400 opacity-40'}`}>Basic</th>
                                    <th className={`p-4 w-1/4 text-center font-bold text-xl transition-all duration-300 ${selectedPlan === 'Professional' ? 'text-[#11468F] opacity-100 scale-110' : 'text-gray-400 opacity-40'}`}>Professional</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                <ComparisonRow feature="Classes per month" free="1" basic="8" pro="20" selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Access to online classes" free={true} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Health & fitness guides" free={true} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Full Warmup guide" free={true} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Access video Link" free={false} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Full diet plan" free={false} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Nutritional support" free={false} basic={true} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Full customize plan" free={false} basic={false} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="Daily progress check up" free={false} basic={false} pro={true} selectedPlan={selectedPlan} />
                                <ComparisonRow feature="All Intermediate package" free={false} basic={false} pro={true} selectedPlan={selectedPlan} />
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>

            <TestimonialSection />
            <FooterSection />
        </div>
    );
};

// Helper Component for Table Rows
const ComparisonRow = ({ feature, free, basic, pro, selectedPlan }) => {
    const renderValue = (val) => {
        if (val === true) return <CheckCircle2 size={24} className="text-green-500 mx-auto" />;
        if (val === false) return <XCircle size={24} className="text-red-400 mx-auto opacity-60 stroke-[1.5]" />;
        return <span className="font-bold text-fitness-dark-blue text-lg">{val}</span>;
    };

    // Calculate highlighting class
    const getCellClass = (planName) => {
        const isSelected = selectedPlan === planName;
        return isSelected
            ? "bg-white scale-110 shadow-[0_2px_15px_rgba(0,0,0,0.08)] opacity-100 border-x border-gray-50 z-10 relative rounded-lg"
            : "opacity-30 blur-[0.3px] grayscale scale-95";
    };

    return (
        <tr className="odd:bg-transparent even:bg-transparent hover:bg-transparent transition-colors border-b border-gray-100/50 last:border-0 relative">
            <td className="p-6 py-6 text-fitness-dark-blue font-bold flex items-center gap-2 text-base">
                {feature}
                <Info size={16} className="text-gray-400 cursor-help" />
            </td>
            <td className={`p-6 py-6 text-center transition-all duration-500 ease-in-out ${getCellClass('Free')}`}>{renderValue(free)}</td>
            <td className={`p-6 py-6 text-center transition-all duration-500 ease-in-out ${getCellClass('Basic')}`}>{renderValue(basic)}</td>
            <td className={`p-6 py-6 text-center transition-all duration-500 ease-in-out ${getCellClass('Professional')}`}>{renderValue(pro)}</td>
        </tr>
    );
};

export default Membership;
