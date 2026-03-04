import React, { useState } from 'react';
import { Check, Heart, X, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleClose = () => {
        navigate('/');
    };

    return (
        <div className="min-h-screen w-full bg-fitness-blue flex items-center justify-center p-4 relative overflow-hidden">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 w-full max-w-lg relative z-50 shadow-2xl">
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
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

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-fitness-dark-blue">
                        Hey there, welcome <br />
                        back!
                    </h1>
                </div>

                {/* Form */}
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all mt-4"
                    >
                        Login
                    </button>

                    <div className="text-center">
                        <Link to="#" className="text-fitness-blue font-bold text-sm hover:underline">
                            Forgot Password?
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
