import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Check, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import SignupModal from './SignupModal';
import LoginModal from './LoginModal';

const Navbar = ({ activePage = 'Home', theme = 'dark' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showSignup, setShowSignup] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    const isLight = theme === 'light';
    const textColor = isLight ? 'text-fitness-dark-blue' : 'text-white';
    const subTextColor = isLight ? 'text-gray-500' : 'text-gray-200';
    const hoverColor = 'hover:text-fitness-lime';
    const activeClass = `font-bold ${isLight ? 'text-black' : 'text-white'} border-b-2 border-fitness-lime pb-1`;
    const checkColor = isLight ? 'text-fitness-blue' : 'text-white';

    return (
        <nav className={`relative z-50 w-full px-6 py-6 flex items-center justify-between max-w-7xl mx-auto ${isLight ? 'bg-white' : ''}`}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
                <div className="relative flex items-center justify-center">
                    <Heart size={32} strokeWidth={2.5} className={isLight ? 'text-fitness-blue' : 'text-white'} />
                    <Check size={14} strokeWidth={4} className={`${isLight ? 'text-fitness-blue' : 'text-white'} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-0.5`} />
                </div>
                <span className={`text-3xl font-sans tracking-wide ${isLight ? 'text-fitness-blue' : 'text-white'}`}>
                    <span className="font-bold">Bulk</span>
                    <span className="font-light">ing</span>
                </span>
            </Link>

            {/* Desktop Links */}
            <div className={`hidden lg:flex items-center gap-8 text-sm font-medium ${subTextColor}`}>
                <Link to="/" className={`${activePage === 'Home' ? activeClass : 'transition-colors ' + hoverColor}`}>Home</Link>
                <Link to="/programs" className={`${activePage === 'Programs' ? activeClass : 'transition-colors ' + hoverColor}`}>Programs</Link>
                <Link to="/trainers" className={`${activePage === 'Trainers' ? activeClass : 'transition-colors ' + hoverColor}`}>Trainers</Link>
                <Link to="/membership" className={`${activePage === 'Membership' ? activeClass : 'transition-colors ' + hoverColor}`}>Membership</Link>
                <Link to="/contact" className={`${activePage === 'Contact' ? activeClass : 'transition-colors ' + hoverColor}`}>Contact</Link>
            </div>

            {/* Desktop Actions */}
            <div className={`hidden lg:flex items-center gap-4 ${textColor}`}>
                <div className={`relative cursor-pointer transition-colors ${hoverColor}`}>
                    <ShoppingCart size={24} />
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                        0
                    </span>
                </div>
                <button
                    onClick={() => setShowLogin(true)}
                    className={`px-6 py-2 rounded-full border ${isLight ? 'border-gray-300 text-black hover:border-black' : 'border-white/30 hover:border-white'} transition-colors text-sm font-semibold`}
                >
                    Log In
                </button>
                <button
                    onClick={() => setShowSignup(true)}
                    className="px-6 py-2 rounded-full bg-fitness-lime text-fitness-dark-blue hover:bg-opacity-90 transition-colors text-sm font-bold shadow-lg shadow-fitness-lime/20"
                >
                    Sign Up
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button className={`lg:hidden ${textColor}`} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className={`absolute top-full left-0 w-full ${isLight ? 'bg-white border-gray-100' : 'bg-fitness-blue/95 border-white/10'} border-b p-6 flex flex-col gap-4 lg:hidden shadow-xl backdrop-blur-lg z-50`}>
                    <Link to="/" className={activePage === 'Home' ? 'text-fitness-lime font-bold' : `${textColor} hover:text-fitness-lime`}>Home</Link>
                    <Link to="/programs" className={activePage === 'Programs' ? 'text-fitness-lime font-bold' : `${textColor} hover:text-fitness-lime`}>Programs</Link>
                    <Link to="/trainers" className={`${textColor} hover:text-fitness-lime`}>Trainers</Link>
                    <Link to="/membership" className={`${textColor} hover:text-fitness-lime`}>Membership</Link>
                    <Link to="/contact" className={`${textColor} hover:text-fitness-lime`}>Contact</Link>
                    <div className="flex flex-col gap-3 mt-4">
                        <button
                            onClick={() => { setShowLogin(true); setIsOpen(false); }}
                            className={`px-6 py-2 rounded-full border ${isLight ? 'border-gray-300 text-black' : 'border-white/30 text-white'} text-center`}
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => { setShowSignup(true); setIsOpen(false); }}
                            className="px-6 py-2 rounded-full bg-fitness-lime text-fitness-dark-blue text-center font-bold"
                        >
                            Sign Up
                        </button>
                    </div>
                </div>
            )}
            {showSignup && (
                <SignupModal
                    onClose={() => setShowSignup(false)}
                    onSwitchToLogin={() => {
                        setShowSignup(false);
                        setShowLogin(true);
                    }}
                />
            )}
            {showLogin && (
                <LoginModal
                    onClose={() => setShowLogin(false)}
                    onSwitchToSignup={() => {
                        setShowLogin(false);
                        setShowSignup(true);
                    }}
                />
            )}
        </nav>
    );
};

export default Navbar;
