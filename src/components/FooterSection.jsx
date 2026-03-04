import React from 'react';
import { Check, Heart, Facebook, Linkedin, Twitter, Youtube, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const FooterSection = () => {
    return (
        <footer className="w-full">

            {/* CTA Section */}
            <div className="bg-fitness-blue py-20 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                            Discover Your Potential
                        </h2>
                        <p className="text-blue-100 text-sm lg:text-base leading-relaxed opacity-90 max-w-lg">
                            Workout was started by James and Mount in 2012. It's our mission to help people in Denver get fit, stay healthy, and live life on their terms without fitness being an obstacle.
                        </p>
                    </div>
                    <button className="bg-fitness-lime text-fitness-dark-blue font-bold px-10 py-4 rounded-full shadow-lg hover:bg-white hover:scale-105 transition-all duration-300">
                        Get Started
                    </button>
                </div>
            </div>

            {/* Main Footer */}
            <div className="bg-[#051324] text-white pt-24 pb-12 px-6">
                <div className="max-w-7xl mx-auto">

                    {/* Top Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

                        {/* Brand Column */}
                        <div className="lg:col-span-4 flex flex-col gap-6">
                            {/* Logo */}
                            <div className="flex items-center gap-3">
                                <div className="relative flex items-center justify-center">
                                    <Heart size={28} strokeWidth={2.5} className="text-white" />
                                    <Check size={12} strokeWidth={4} className="text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-0.5" />
                                </div>
                                <span className="text-2xl font-sans tracking-wide">
                                    <span className="font-bold">Bulk</span>
                                    <span className="font-light">ing</span>
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                                Get fit, stay healthy, and live life on their terms without fitness being an obstacle.
                            </p>
                        </div>

                        {/* Navigation Links */}
                        <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-4">
                                <Link to="/" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">Home</Link>
                                <Link to="/programs" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">Programs</Link>
                                <Link to="/membership" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">Membership</Link>
                            </div>
                            <div className="flex flex-col gap-4">
                                <Link to="/blog" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">Blog</Link>
                                <Link to="/contact" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">Contact</Link>
                                <Link to="/about" className="text-gray-300 hover:text-fitness-lime text-sm transition-colors">About Us</Link>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div className="lg:col-span-4">
                            <h4 className="font-bold text-lg mb-6 text-gray-200">Newsletter</h4>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="email"
                                    placeholder="Your email here"
                                    className="bg-white/10 border border-white/10 rounded-full px-6 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-fitness-lime flex-grow"
                                />
                                <button className="bg-fitness-lime text-fitness-dark-blue font-bold px-8 py-3 rounded-full hover:bg-white transition-colors">
                                    Send
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <p className="text-gray-500 text-xs">
                            © 2022 Nguli® Global Inc.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4">
                            {[Facebook, Linkedin, Twitter, Youtube, Instagram].map((Icon, idx) => (
                                <a key={idx} href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-fitness-lime hover:text-fitness-dark-blue transition-all">
                                    <Icon size={14} />
                                </a>
                            ))}
                        </div>

                        <div className="flex items-center gap-6 text-xs text-gray-500">
                            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
                            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default FooterSection;
