import React, { useState } from 'react';
import { BicepsFlexed, Timer, Dumbbell, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TestimonialSection from '../components/TestimonialSection';
import FooterSection from '../components/FooterSection';

const ProfessionalPlan = () => {
    const [duration, setDuration] = useState('1 Month');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
    const selectDuration = (value) => {
        setDuration(value);
        setIsDropdownOpen(false);
    };

    const durationOptions = ['1 Month', '3 Months', '6 Months', '1 Year'];

    const getPriceDetails = () => {
        const basePrice = 289;
        switch (duration) {
            case '3 Months': return { price: basePrice * 3, period: '/ 3 Months' };
            case '6 Months': return { price: basePrice * 6, period: '/ 6 Months' };
            case '1 Year': return { price: basePrice * 12, period: '/ Year' };
            default: return { price: basePrice, period: '/ Month' };
        }
    };

    const { price, period } = getPriceDetails();

    const navigate = useNavigate();

    const handlePurchase = () => {
        navigate('/payment', {
            state: {
                planName: 'Professional Plan',
                price: price,
                duration: duration,
                features: [
                    '20 classes per month',
                    'All in basic package',
                    'Daily progress check up',
                    'Nutritional support'
                ]
            }
        });
    };

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Navbar activePage="Membership" theme="light" />

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl lg:text-7xl font-medium text-fitness-dark-blue mb-4 tracking-[-0.02em]">
                    Professional <span className="font-light">Plan</span>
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

                    {/* Left Column: Content */}
                    <div className="lg:col-span-8 flex flex-col gap-8">
                        <div>
                            <h3 className="text-2xl font-bold text-fitness-dark-blue mb-4">About the plan</h3>
                            <p className="text-gray-500 leading-relaxed mb-4">
                                Diam ante tortor diam mauris. Feugiat fames in et neque. Sem mollis sagittis id bibendum vitae magna risus. Feugiat adipiscing gravida bibendum adipiscing vel fermentum potenti. Mus ipsum consequat morbi aenean orci mauris integer eu. Purus accumsan non a ut aliquet volutpat leo. At vitae porttitor blandit porta. Pretium sed tempor vestibulum sit urna. Potenti purus sodales in enim nunc. In et auctor fusce sit donec condimentum. Diam ultrices enim nunc ornare id aliquet sed arcu commodo. Aliquam morbi fermentum amet dui ullamcorper praesent elit. Viverra nam massa cursus leo blandit eget eu. Tempor enim neque metus nunc sodales at eros. Malesuada placerat vestibulum amet sit tempor mi dignissim. Feugiat nullam urna gravida vulputate mi eleifend laoreet. Nunc facilisis egestas faucibus eget suspendisse. In id pulvinar sem
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-fitness-dark-blue mb-4">Is this the right package for me?</h3>
                            <p className="text-gray-500 leading-relaxed mb-4">
                                Consectetur adipiscing elit. Odio amet egestas dignissim eu nunc. Id pulvinar enim volutpat tellus. Cras tellus ac dui at sed.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-4">
                                Viverra urna imperdiet non malesuada. In massa id tellus natoque augue in et, et. Suspendisse feugiat <span className="text-blue-600 font-bold cursor-pointer hover:underline">scelerisque</span> et, viverra urna imperdiet.Vitae interdum quis lacus ut viverra.
                            </p>
                            <ul className="list-decimal list-inside text-gray-500 leading-relaxed space-y-2 ml-2">
                                <li>Enim eu turpis egestas pretium aenean pharetra magna ac placerat.</li>
                                <li>Nunc semper velit netus donec commodo.</li>
                                <li>Lacus hendrerit aliquam habitant eget faucibus venenatis turpis</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Details Card */}
                    <div className="lg:col-span-4 sticky top-32">
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                            <h3 className="text-xl font-bold text-fitness-dark-blue mb-2">Get your package</h3>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada.
                            </p>

                            <div className="mb-8">
                                <h4 className="font-bold text-fitness-dark-blue mb-4">What's Includes:</h4>
                                <ul className="flex flex-col gap-4">
                                    <li className="flex items-center gap-3 text-sm font-medium text-fitness-dark-blue">
                                        <CheckCircle2 size={18} className="text-blue-600 shrink-0" strokeWidth={2.5} />
                                        20 classes per month
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-medium text-fitness-dark-blue">
                                        <CheckCircle2 size={18} className="text-blue-600 shrink-0" strokeWidth={2.5} />
                                        All in basic package
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-medium text-fitness-dark-blue">
                                        <CheckCircle2 size={18} className="text-blue-600 shrink-0" strokeWidth={2.5} />
                                        Daily progress check up
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-medium text-fitness-dark-blue">
                                        <CheckCircle2 size={18} className="text-blue-600 shrink-0" strokeWidth={2.5} />
                                        Nutritional support
                                    </li>
                                </ul>
                            </div>

                            <div className="mb-8">
                                <h4 className="font-bold text-fitness-dark-blue mb-2 text-sm">Package Duration</h4>
                                <div className="relative">
                                    <button
                                        onClick={toggleDropdown}
                                        className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg text-gray-700 font-medium text-sm flex items-center justify-between hover:border-fitness-blue transition-colors bg-white"
                                    >
                                        {duration}
                                        {isDropdownOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </button>

                                    {isDropdownOpen && (
                                        <div className="absolute top-full mt-2 left-0 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-20 overflow-hidden">
                                            {durationOptions.map((option) => (
                                                <button
                                                    key={option}
                                                    onClick={() => selectDuration(option)}
                                                    className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${duration === option ? 'text-fitness-blue font-bold bg-blue-50' : 'text-gray-600'}`}
                                                >
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-bold text-fitness-dark-blue">${price.toFixed(2)}</span>
                                <span className="text-gray-400 font-medium text-sm">{period}</span>
                            </div>

                            <div className="flex flex-col gap-4">
                                <button
                                    onClick={handlePurchase}
                                    className="w-full py-4 rounded-full bg-fitness-lime text-fitness-dark-blue font-bold shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity"
                                >
                                    Purchase Now
                                </button>
                                <button className="w-full py-4 rounded-full bg-white border border-fitness-dark-blue text-fitness-dark-blue font-bold hover:bg-gray-50 transition-colors">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            <TestimonialSection />
            <FooterSection />
        </div>
    );
};

export default ProfessionalPlan;
