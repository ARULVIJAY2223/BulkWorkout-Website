import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';

const PaymentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { planName, price, duration, features } = location.state || {
        planName: 'Basic Plan',
        price: 149.00,
        duration: '1 Month',
        features: ['8 classes per month', 'All in basic package', '1-on-1 personal training']
    }; // Default fallback

    const [paymentMethod, setPaymentMethod] = useState('card'); // 'paypal', 'applepay', 'card'
    const [formData, setFormData] = useState({
        cardName: '',
        cardNumber: '',
        postalCode: '',
        expiration: '',
        cvv: ''
    });
    const [errors, setErrors] = useState({});
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.cardName.trim()) newErrors.cardName = 'Cardholder name is required';
        if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
        else if (formData.cardNumber.replace(/\s/g, '').length < 13) newErrors.cardNumber = 'Invalid card number';

        if (!formData.postalCode.trim()) newErrors.postalCode = 'Zip code is required';

        if (!formData.expiration.trim()) newErrors.expiration = 'Expiration is required';
        // Simple MM/YY format check could go here

        if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
        else if (formData.cvv.length < 3) newErrors.cvv = 'Invalid CVV';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleConfirmPay = () => {
        if (validateForm()) {
            setIsSuccess(true);
            window.scrollTo(0, 0);
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-white">
                <Navbar activePage="Membership" theme="light" />
                <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center min-h-[60vh]">
                    <div className="w-32 h-32 rounded-full bg-[#E8F8F0] border-[4px] border-[#0CB45B] flex items-center justify-center mb-8 animate-in zoom-in duration-300">
                        <CheckCircle2 size={64} className="text-[#0CB45B]" strokeWidth={3} />
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue mb-4">
                        Payment Successful!
                    </h1>
                    <p className="text-gray-500 text-lg mb-12 max-w-md">
                        Thank you for your purchase. Your subscription to the <span className="font-bold text-fitness-dark-blue">{planName}</span> is now active.
                    </p>

                    <div className="bg-gray-50 rounded-2xl p-8 w-full max-w-md mb-12 border border-gray-100">
                        <div className="flex justify-between mb-4">
                            <span className="text-gray-500">Amount Paid</span>
                            <span className="font-bold text-fitness-dark-blue text-xl">${price.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-4">
                            <span className="text-gray-500">Plan</span>
                            <span className="font-bold text-fitness-dark-blue">{planName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Transaction ID</span>
                            <span className="font-bold text-fitness-dark-blue">#TRX-{Math.floor(Math.random() * 1000000)}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="bg-fitness-lime text-fitness-dark-blue font-bold px-12 py-4 rounded-full shadow-lg hover:opacity-90 transition-all hover:scale-105"
                    >
                        Return to Home
                    </button>
                </main>
                <FooterSection />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar activePage="Membership" theme="light" />

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <h1 className="text-4xl lg:text-5xl font-medium text-fitness-dark-blue mb-16">
                    Get your package
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Left Column: Payment Form */}
                    <div className="lg:col-span-7">
                        <h3 className="text-xl font-bold text-fitness-dark-blue mb-6">Pay with</h3>

                        {/* Payment Methods */}
                        <div className="flex flex-col gap-4 mb-8">
                            {/* PayPal */}
                            <label className={`relative flex items-center gap-6 px-8 py-4 border rounded-full cursor-pointer transition-all group ${paymentMethod === 'paypal' ? 'border-gray-200 bg-white shadow-sm ring-1 ring-gray-100' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors shrink-0 ${paymentMethod === 'paypal' ? 'border-gray-300' : 'border-gray-100'}`}>
                                    {paymentMethod === 'paypal' && <div className="w-3.5 h-3.5 rounded-full bg-gray-400/80" />}
                                </div>
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={paymentMethod === 'paypal'}
                                    onChange={() => setPaymentMethod('paypal')}
                                    className="hidden"
                                />
                                <div className="flex items-center gap-3">
                                    {/* PayPal Icon */}
                                    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M26.46 10.45C26.17 7.02 23.96 4.95 19.89 4.95H10.15C9.42 4.95 8.79 5.43 8.64 6.13L5.3 26.54C5.24 26.89 5.53 27.21 5.89 27.21H10.65C11.16 27.21 11.6 26.85 11.69 26.35L12.75 19.98L12.83 19.46C12.92 18.96 13.36 18.6 13.87 18.6H16.89C22.65 18.6 27.13 16.35 26.46 10.45Z" fill="#003087" />
                                        <path d="M26.46 10.45C26.17 7.02 23.96 4.95 19.89 4.95H10.15C9.42 4.95 8.79 5.43 8.64 6.13L5.3 26.54C5.24 26.89 5.53 27.21 5.89 27.21H10.65C11.16 27.21 11.6 26.85 11.69 26.35L12.75 19.98L12.83 19.46C12.92 18.96 13.36 18.6 13.87 18.6H16.89C22.65 18.6 27.13 16.35 26.46 10.45Z" fill="#003087" />
                                        <path d="M12.97 18.6H16.89C21.43 18.6 24.36 16.37 24.03 12.39C23.86 10.41 22.46 8.73 19.81 8.24C20.66 8.94 21.05 10.19 20.82 12.33C20.35 16.48 17.51 18.6 13.43 18.6H11.08L10.59 21.61L10.15 24.28H13.82C14.33 24.28 14.77 23.92 14.86 23.42L15.35 20.32L15.42 19.96C15.52 19.48 15.14 19.06 14.65 19.06H13.6L12.97 18.6Z" fill="#009CDE" />
                                        <path d="M11.69 26.34L12.55 21.12L12.75 19.97L13.19 19.46L20.82 12.33C20.82 12.33 20.9 11.58 19.81 8.24C19.88 8.24 19.95 8.24 20.03 8.24H10.15C9.42 8.24 8.79 8.72 8.64 9.42L5.3 29.83C5.24 30.18 5.53 30.5 5.89 30.5H10.65C11.16 30.5 11.6 30.14 11.69 29.64L11.69 26.34Z" fill="#003087" />
                                    </svg>
                                    <span className="font-bold text-[#003087] italic text-xl">PayPal</span>
                                </div>
                            </label>

                            {/* Apple Pay */}
                            <label className={`relative flex items-center gap-6 px-8 py-4 border rounded-full cursor-pointer transition-all group ${paymentMethod === 'applepay' ? 'border-gray-200 bg-white shadow-sm ring-1 ring-gray-100' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                                <div className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors shrink-0 ${paymentMethod === 'applepay' ? 'border-gray-300' : 'border-gray-100'}`}>
                                    {paymentMethod === 'applepay' && <div className="w-3.5 h-3.5 rounded-full bg-gray-400/80" />}
                                </div>
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={paymentMethod === 'applepay'}
                                    onChange={() => setPaymentMethod('applepay')}
                                    className="hidden"
                                />
                                <div className="flex items-center gap-1.5 text-fitness-dark-blue">
                                    <svg className="w-6 h-6 mb-1" viewBox="0 0 384 512" fill="currentColor">
                                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5c0 66.2 23.9 122.2 58.5 177.6 33.1 53.1 65.7 100.5 108.8 98.6 30.5-1.3 46.8-19.2 86.8-20 41.7 .8 55.4 19.9 90.7 19.1 27.6-1.5 56.7-29.1 82.1-66 22-31.9 31.7-65.7 32-67.6-.2-.3-61.8-17.7-64.2-146.5zM279 97c11.6-17.3 20.5-38.6 15.6-69.8-20.7 2.7-48.4 18.2-64.8 38.3-10.9 13.9-20.6 38.9-15.7 65.5 22.8 1.9 49.3-15.9 64.9-34z" />
                                    </svg>
                                    <span className="font-medium text-xl">Pay</span>
                                </div>
                            </label>
                        </div>

                        <div className="mb-8">
                            <span className="text-gray-400 text-sm">Or using a credit card</span>
                        </div>

                        {/* Credit Card Form */}
                        <div className="flex flex-col gap-6">
                            <div>
                                <label className="block text-fitness-dark-blue font-bold text-sm mb-2">Cardholder Name</label>
                                <input
                                    type="text"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleInputChange}
                                    className={`w-full bg-gray-50 border rounded-xl px-4 py-3 focus:outline-none focus:border-fitness-blue transition-colors ${errors.cardName ? 'border-red-500' : 'border-gray-200'}`}
                                    placeholder="Enter full name"
                                />
                                {errors.cardName && <p className="text-red-500 text-xs mt-1 ml-1">{errors.cardName}</p>}
                            </div>

                            <div>
                                <label className="block text-fitness-dark-blue font-bold text-sm mb-2">Card Number</label>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    className={`w-full bg-gray-50 border rounded-xl px-4 py-3 focus:outline-none focus:border-fitness-blue transition-colors ${errors.cardNumber ? 'border-red-500' : 'border-gray-200'}`}
                                    placeholder="Ex: 31111 1111 1111 1111"
                                />
                                {errors.cardNumber && <p className="text-red-500 text-xs mt-1 ml-1">{errors.cardNumber}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-fitness-dark-blue font-bold text-sm mb-2">Postal Code</label>
                                    <input
                                        type="text"
                                        name="postalCode"
                                        value={formData.postalCode}
                                        onChange={handleInputChange}
                                        className={`w-full bg-gray-50 border rounded-xl px-4 py-3 focus:outline-none focus:border-fitness-blue transition-colors ${errors.postalCode ? 'border-red-500' : 'border-gray-200'}`}
                                        placeholder="Zip Code"
                                    />
                                    {errors.postalCode && <p className="text-red-500 text-xs mt-1 ml-1">{errors.postalCode}</p>}
                                </div>
                                <div>
                                    <label className="block text-fitness-dark-blue font-bold text-sm mb-2">Expiration</label>
                                    <input
                                        type="text"
                                        name="expiration"
                                        value={formData.expiration}
                                        onChange={handleInputChange}
                                        className={`w-full bg-gray-50 border rounded-xl px-4 py-3 focus:outline-none focus:border-fitness-blue transition-colors ${errors.expiration ? 'border-red-500' : 'border-gray-200'}`}
                                        placeholder="MM/YY"
                                    />
                                    {errors.expiration && <p className="text-red-500 text-xs mt-1 ml-1">{errors.expiration}</p>}
                                </div>
                                <div>
                                    <label className="block text-fitness-dark-blue font-bold text-sm mb-2">CVV</label>
                                    <input
                                        type="text"
                                        name="cvv"
                                        value={formData.cvv}
                                        onChange={handleInputChange}
                                        className={`w-full bg-gray-50 border rounded-xl px-4 py-3 focus:outline-none focus:border-fitness-blue transition-colors ${errors.cvv ? 'border-red-500' : 'border-gray-200'}`}
                                        placeholder="123"
                                    />
                                    {errors.cvv && <p className="text-red-500 text-xs mt-1 ml-1">{errors.cvv}</p>}
                                </div>
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-fitness-lime focus:ring-fitness-lime" />
                                <span className="text-fitness-dark-blue font-medium">Save card</span>
                            </label>

                            <button
                                onClick={handleConfirmPay}
                                className="bg-fitness-lime text-fitness-dark-blue font-bold text-lg py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:opacity-90 transition-opacity mt-4 w-fit px-12"
                            >
                                Confirm and pay
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 top-32 sticky">
                            <div className="flex items-baseline gap-1 mb-2">
                                <span className="text-4xl font-bold text-fitness-dark-blue">${price.toFixed(2)}</span>
                                <span className="text-gray-400 font-medium text-sm">/{duration.includes('Month') ? 'Month' : 'Year'}</span>
                            </div>

                            <h3 className="text-xl font-bold text-fitness-dark-blue mb-4">{planName}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                It's a long established fact that a reader will be distracted by the readable content
                            </p>

                            <div className="mb-8">
                                <h4 className="font-bold text-fitness-dark-blue mb-4">What's Includes:</h4>
                                <ul className="flex flex-col gap-4">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-3 text-sm font-medium text-fitness-dark-blue">
                                            <div className="bg-blue-50 rounded-full p-0.5">
                                                <CheckCircle2 size={16} className="text-blue-600 shrink-0" strokeWidth={2.5} />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mb-2">
                                <h4 className="font-bold text-fitness-dark-blue mb-2 text-sm">Package Duration</h4>
                                <div className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-700 font-medium text-sm flex items-center justify-between bg-white">
                                    {duration}
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </main>

            <FooterSection />
        </div>
    );
};

export default PaymentPage;
