import React, { useState } from 'react';
import { Check, Heart, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const SignupModal = ({ onClose, onSwitchToLogin }) => {
    const [email, setEmail] = useState('');
    const [isChecked, setIsChecked] = useState(false);
    const [errors, setErrors] = useState({});

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const handleContinue = () => {
        const newErrors = {};

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!isChecked) {
            newErrors.terms = 'You must agree to the terms';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            // Proceed
            console.log('Valid signup');
            onClose(); // Or navigate to next step
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Blurred Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-md"
                onClick={onClose}
            ></div>

            <div className="bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-12 w-full max-w-lg relative z-10 shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 md:top-6 md:right-6 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="relative flex items-center justify-center">
                        <Heart size={24} strokeWidth={2.5} className="text-fitness-dark-blue" />
                        <Check size={10} strokeWidth={4} className="text-fitness-dark-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-0.5" />
                    </div>
                    <span className="text-xl font-sans tracking-wide text-fitness-dark-blue">
                        <span className="font-bold">Bulk</span>
                        <span className="font-light">ing</span>
                    </span>
                </div>

                <h1 className="text-3xl font-bold text-center text-fitness-dark-blue mb-10">
                    Welcome to Work<span className="font-normal">out</span>
                </h1>

                {/* Social Login Buttons */}
                <div className="flex gap-4 mb-8">
                    <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-3 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                fill="#4285F4"
                            />
                            <path
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                fill="#34A853"
                            />
                            <path
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                fill="#EA4335"
                            />
                        </svg>
                        Continue with Google
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 rounded-full py-3 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06.35C2.79 20.18 2 14.19 2 11.32c0-4.12 2.7-6.57 5.75-6.57 1.48 0 2.53.69 3.2 1.08.73.41 1.62.41 2.35-.01.99-.57 2.21-1.07 3.73-1.07 1.01 0 2.54.34 3.78 1.58-3.25 1.65-2.68 6.13.79 7.42-.48 2.37-1.8 4.92-3.3 6.53h-.25zM12.03 4.67c.18-1.57 1.25-3.17 2.98-3.67.63 2.65-2.73 4.29-2.98 3.67z" />
                        </svg>
                        Continue with Apple
                    </button>
                </div>

                <div className="relative mb-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-100"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white text-gray-400">Or Sign Up with</span>
                    </div>
                </div>

                {/* Form */}
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>
                    <div>
                        <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            className={`w-full px-6 py-4 rounded-2xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm`}
                        />
                        {errors.email && <p className="text-red-500 text-xs ml-4 mt-2 font-medium">{errors.email}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all"
                    >
                        Continue
                    </button>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    checked={isChecked}
                                    onChange={(e) => {
                                        setIsChecked(e.target.checked);
                                        if (errors.terms) setErrors({ ...errors, terms: '' });
                                    }}
                                    className={`peer h-5 w-5 cursor-pointer appearance-none rounded-md border ${errors.terms ? 'border-red-500' : 'border-gray-200'} checked:border-fitness-lime checked:bg-fitness-lime transition-all`}
                                />
                                <Check
                                    size={14}
                                    strokeWidth={3}
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-fitness-dark-blue opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                                />
                            </div>
                            <label htmlFor="terms" className="text-xs text-gray-400 ml-1">
                                I agree to Claraa <Link to="/terms-of-service" className="text-fitness-blue font-bold hover:underline">Terms of Use</Link> and <Link to="/privacy-policy" className="text-fitness-blue font-bold hover:underline">Privacy Policy</Link>
                            </label>
                        </div>
                        {errors.terms && <p className="text-red-500 text-xs ml-1 font-medium">{errors.terms}</p>}
                    </div>
                </form>

                <div className="text-center mt-8">
                    <p className="text-gray-400 text-sm">
                        Already have an account? <button onClick={onSwitchToLogin} className="text-fitness-blue font-bold hover:underline">Log In</button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupModal;
