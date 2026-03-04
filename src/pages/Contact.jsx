import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';

const Contact = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue">
            <Navbar activePage="Contact" theme="light" />

            <main className="max-w-7xl mx-auto px-6 pt-16 pb-32">
                {/* Header Section */}
                <div className="mb-16">
                    <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
                        Let's get <span className="font-normal">in touch!</span>
                    </h1>
                    <p className="text-gray-500 text-lg max-w-xl leading-relaxed">
                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7 flex flex-col gap-8">
                        {/* Full Name */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-sm ml-1 text-fitness-dark-blue">Full Name</label>
                            <input
                                type="text"
                                placeholder="What's your Name?"
                                className="w-full px-8 py-5 rounded-full border border-gray-100 bg-white placeholder-gray-300 focus:outline-none focus:border-fitness-blue focus:ring-1 focus:ring-fitness-blue transition-all"
                            />
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-sm ml-1 text-fitness-dark-blue">Email</label>
                            <input
                                type="email"
                                placeholder="What's your Email?"
                                className="w-full px-8 py-5 rounded-full border border-gray-100 bg-white placeholder-gray-300 focus:outline-none focus:border-fitness-blue focus:ring-1 focus:ring-fitness-blue transition-all"
                            />
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-sm ml-1 text-fitness-dark-blue">Phone</label>
                            <input
                                type="tel"
                                placeholder="What's your Phone?"
                                className="w-full px-8 py-5 rounded-full border border-gray-100 bg-white placeholder-gray-300 focus:outline-none focus:border-fitness-blue focus:ring-1 focus:ring-fitness-blue transition-all"
                            />
                        </div>

                        {/* Message */}
                        <div className="flex flex-col gap-3">
                            <label className="font-bold text-sm ml-1 text-fitness-dark-blue">Input Title</label>
                            <textarea
                                placeholder="Write your message..."
                                rows="6"
                                className="w-full px-8 py-6 rounded-[2rem] border border-gray-100 bg-white placeholder-gray-300 focus:outline-none focus:border-fitness-blue focus:ring-1 focus:ring-fitness-blue transition-all resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end mt-4">
                            <button className="px-12 py-4 bg-fitness-lime text-fitness-dark-blue font-bold rounded-full hover:opacity-90 transition-opacity shadow-[0_4px_20px_rgba(186,255,57,0.3)]">
                                Send Message
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Contact Details Card */}
                    <div className="lg:col-span-5">
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-gray-50 sticky top-32">
                            <h3 className="text-xl font-bold mb-4">Contact Details</h3>
                            <p className="text-gray-500 mb-10 leading-relaxed text-sm">
                                Fill up the form and our team will get back to you with in 24 hours.
                            </p>

                            <div className="flex flex-col gap-8">
                                {/* Phone */}
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <Phone size={20} className="text-fitness-dark-blue" />
                                    </div>
                                    <span className="font-bold text-fitness-dark-blue">+1 432 1234 234</span>
                                </div>

                                {/* Email */}
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <Mail size={20} className="text-fitness-dark-blue" />
                                    </div>
                                    <span className="font-bold text-fitness-dark-blue">hello@nguli.com</span>
                                </div>

                                {/* Location */}
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center shrink-0">
                                        <MapPin size={20} className="text-fitness-dark-blue" />
                                    </div>
                                    <span className="font-bold text-fitness-dark-blue">105 Street, Seatle-US</span>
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

export default Contact;
