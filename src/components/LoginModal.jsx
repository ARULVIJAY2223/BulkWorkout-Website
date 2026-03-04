import React, { useState, useRef } from 'react';
import { Check, Heart, X, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoginModal = ({ onClose, onSwitchToSignup }) => {
    const [step, setStep] = useState('login'); // 'login' | 'confirm' | 'code'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [verificationMethod, setVerificationMethod] = useState('email'); // 'email' | 'text'
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const inputRefs = useRef([]);

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const maskEmail = (email) => {
        if (!email) return '';
        const [user, domain] = email.split('@');
        if (!user || !domain) return email;
        const visibleUser = user.slice(0, Math.min(4, user.length));
        const [domainName, domainExt] = domain.split('.');
        if (!domainName) return email;
        const visibleDomain = domainName.slice(0, Math.min(2, domainName.length));
        return `${visibleUser}••••@${visibleDomain}•••.${domainExt || 'com'}`;
    };

    const handleLogin = () => {
        const newErrors = {};

        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setStep('confirm');
        }
    };

    const handleConfirm = () => {
        setStep('code');
    };

    const handleForgotSubmit = () => {
        const newErrors = {};
        if (!email) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setStep('reset-code');
        }
    }

    const handleNewPasswordSubmit = () => {
        const newErrors = {};

        if (!newPassword) {
            newErrors.newPassword = 'New Password is required';
        } else if (newPassword.length < 6) {
            newErrors.newPassword = 'Password must be at least 6 characters';
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Confirm Password is required';
        } else if (newPassword !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setStep('success');
        }
    }

    const handleOtpChange = (index, value) => {
        // Allow only numbers
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Auto-focus next input
        if (value !== '' && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Backspace handling
        if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleCodeSubmit = () => {
        const otpValue = otp.join('');
        if (otpValue.length === 6) {
            setStep('login-success');
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Blurred Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-md"
                onClick={onClose}
            ></div>

            <div className="bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-12 w-full max-w-lg relative z-50 shadow-2xl animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto no-scrollbar">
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
                        <Check size={10} strokeWidth={4} className="text-fitness-dark-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-0.5 mb-1" />
                    </div>
                    <span className="text-xl font-sans tracking-wide text-fitness-dark-blue">
                        <span className="font-bold">Bulk</span>
                        <span className="font-light">ing</span>
                    </span>
                </div>

                {step === 'login' && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue">
                                Hey there, welcome <br />
                                back!
                            </h1>
                        </div>

                        {/* Login Form */}
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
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

                            <div>
                                <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            if (errors.password) setErrors({ ...errors, password: '' });
                                        }}
                                        className={`w-full px-6 py-4 rounded-2xl border ${errors.password ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-red-500 text-xs ml-4 mt-2 font-medium">{errors.password}</p>}
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all mt-4"
                            >
                                Login
                            </button>

                            <div className="text-center">
                                <button
                                    type="button"
                                    onClick={() => setStep('forgot-password')}
                                    className="text-fitness-blue font-bold text-sm hover:underline"
                                >
                                    Forgot Password?
                                </button>
                            </div>

                            <div className="text-center mt-6">
                                <p className="text-gray-400 text-sm">
                                    Don't have an account? <button onClick={onSwitchToSignup} className="text-fitness-blue font-bold hover:underline">Sign Up</button>
                                </p>
                            </div>
                        </form>
                    </>
                )}

                {step === 'forgot-password' && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue mb-3">
                                Reset Password
                            </h1>
                            <p className="text-gray-400 text-sm">
                                Recover your account password
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleForgotSubmit(); }}>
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
                                className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all mt-4"
                            >
                                Next
                            </button>
                        </form>
                    </>
                )}

                {step === 'reset-code' && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue mb-3">
                                Enter your verification code
                            </h1>
                            <p className="text-gray-400 text-sm px-4">
                                We texted your code to {verificationMethod === 'email' ? maskEmail(email) : '+1 21 726 918'}
                            </p>
                        </div>

                        <div className="flex gap-2 justify-center mb-10">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={el => inputRefs.current[index] = el}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-12 h-12 rounded-full border border-gray-200 text-center text-xl font-bold text-fitness-dark-blue focus:border-fitness-lime focus:outline-none transition-colors"
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setStep('new-password')}
                            className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all"
                        >
                            Next
                        </button>

                        <div className="text-center mt-6">
                            <button className="text-fitness-blue font-bold text-sm hover:underline">
                                Resend
                            </button>
                        </div>
                    </>
                )}

                {step === 'new-password' && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue">
                                Create New Password
                            </h1>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleNewPasswordSubmit(); }}>
                            <div>
                                <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Password</label>
                                <div className="relative">
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={newPassword}
                                        onChange={(e) => {
                                            setNewPassword(e.target.value);
                                            if (errors.newPassword) setErrors({ ...errors, newPassword: '' });
                                        }}
                                        className={`w-full px-6 py-4 rounded-2xl border ${errors.newPassword ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showNewPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                                    </button>
                                </div>
                                {errors.newPassword && <p className="text-red-500 text-xs ml-4 mt-2 font-medium">{errors.newPassword}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">New Password</label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={confirmPassword}
                                        onChange={(e) => {
                                            setConfirmPassword(e.target.value);
                                            if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                                        }}
                                        className={`w-full px-6 py-4 rounded-2xl border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-200'} focus:outline-none focus:border-fitness-lime placeholder-gray-400 text-sm`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                                    </button>
                                </div>
                                {errors.confirmPassword && <p className="text-red-500 text-xs ml-4 mt-2 font-medium">{errors.confirmPassword}</p>}
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all mt-4"
                            >
                                Next
                            </button>
                        </form>
                    </>
                )}

                {step === 'success' && (
                    <div className="flex flex-col items-center text-center py-4">
                        <div className="w-24 h-24 rounded-full bg-[#E8F8F0] border-[3px] border-[#0CB45B] flex items-center justify-center mb-6">
                            <Check size={40} className="text-[#0CB45B]" strokeWidth={4} />
                        </div>
                        <h2 className="text-2xl font-bold text-fitness-dark-blue mb-2">Success!</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            Your password is successfully <br /> created
                        </p>
                        <button
                            onClick={() => setStep('login')}
                            className="px-16 py-3 rounded-full border border-gray-300 text-fitness-dark-blue font-bold hover:bg-gray-50 transition-colors"
                        >
                            Continue
                        </button>
                    </div>
                )}

                {step === 'confirm' && (
                    <>
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue mb-3">
                                Let’s confirm it’s really you
                            </h1>
                            <p className="text-gray-400 text-sm px-4">
                                Help us secure your account. Please complete the verifications below
                            </p>
                        </div>

                        <div className="space-y-4 mb-8">
                            {/* Email Option */}
                            <label
                                className="flex items-start gap-4 p-4 cursor-pointer group"
                                onClick={() => setVerificationMethod('email')}
                            >
                                <div className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${verificationMethod === 'email' ? 'bg-fitness-blue border-fitness-blue' : 'border-gray-200'}`}>
                                    {verificationMethod === 'email' && <Check size={16} className="text-white" strokeWidth={3} />}
                                </div>
                                <div>
                                    <p className="text-fitness-dark-blue font-medium text-sm">
                                        Get the code by email at
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                        {maskEmail(email)}
                                    </p>
                                </div>
                            </label>

                            {/* SMS Option */}
                            <label
                                className="flex items-start gap-4 p-4 cursor-pointer group"
                                onClick={() => setVerificationMethod('text')}
                            >
                                <div className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${verificationMethod === 'text' ? 'bg-fitness-blue border-fitness-blue' : 'border-gray-200'}`}>
                                    {verificationMethod === 'text' && <Check size={16} className="text-white" strokeWidth={3} />}
                                </div>
                                <div>
                                    <p className="text-fitness-dark-blue font-medium text-sm">
                                        Get the code by text message
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                        (SM) at +1 21 726 918
                                    </p>
                                </div>
                            </label>
                        </div>

                        <button
                            type="button"
                            onClick={handleConfirm}
                            className="w-full bg-fitness-lime text-fitness-dark-blue font-bold py-4 rounded-full shadow-lg shadow-fitness-lime/20 hover:bg-opacity-90 transition-all"
                        >
                            Continue
                        </button>
                    </>
                )}

                {step === 'login-success' && (
                    <div className="flex flex-col items-center text-center py-4">
                        <div className="w-24 h-24 rounded-full bg-[#E8F8F0] border-[3px] border-[#0CB45B] flex items-center justify-center mb-6">
                            <Check size={40} className="text-[#0CB45B]" strokeWidth={4} />
                        </div>
                        <h2 className="text-2xl font-bold text-fitness-dark-blue mb-2">Success!</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            You have successfully <br /> logged in
                        </p>
                        <button
                            onClick={onClose}
                            className="px-16 py-3 rounded-full border border-gray-300 text-fitness-dark-blue font-bold hover:bg-gray-50 transition-colors"
                        >
                            Continue
                        </button>
                    </div>
                )}

                {step === 'code' && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-fitness-dark-blue mb-3">
                                Enter your security code
                            </h1>
                            <p className="text-gray-400 text-sm px-4">
                                We texted your code to {verificationMethod === 'email' ? maskEmail(email) : '+1 21 726 918'}
                            </p>
                        </div>

                        <div className="flex gap-2 justify-center mb-10">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={el => inputRefs.current[index] = el}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className="w-12 h-12 rounded-full border border-gray-200 text-center text-xl font-bold text-fitness-dark-blue focus:border-fitness-lime focus:outline-none transition-colors"
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={handleCodeSubmit}
                            className={`w-full font-bold py-4 rounded-full shadow-lg transition-all ${otp.join('').length === 6 ? 'bg-fitness-lime text-fitness-dark-blue shadow-fitness-lime/20 hover:bg-opacity-90' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                            disabled={otp.join('').length !== 6}
                        >
                            Continue
                        </button>
                    </>
                )}
            </div>
        </div >
    );
};

export default LoginModal;
