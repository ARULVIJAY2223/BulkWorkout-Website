import React from 'react';
import { Facebook, Linkedin, Twitter, BicepsFlexed, Heart, Star, AlignCenter } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';

const Trainers = () => {
    const trainers = [
        {
            name: "Jakob Curtis",
            role: "Founder & Owners",
            image: "jakob-curtis.png"
        },
        {
            name: "Ryan Vetrovs",
            role: "Coach",
            image: "ryan-vetrovs.png",
        },
        {
            name: "Marcus Levin",
            role: "Coach",
            image: "marcus-levin.png"
        },
        {
            name: "Ahmad Saris",
            role: "Coach",
            image: "ahmad-saris.png"
        },
        {
            name: "Phillip Mango",
            role: "Coach",
            image: "philip-mango.png",
            objectPosition: "left`"
        },
        {
            name: "Martin Calzoni",
            role: "Coach",
            image: "martin-calzoni.png"
        }
    ];

    const socialIconClass = "w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-fitness-dark-blue hover:bg-fitness-lime hover:border-fitness-lime transition-all duration-300 cursor-pointer";

    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue">
            <Navbar activePage="Trainers" theme="light" />

            <main className="pt-16">
                {/* Hero Section */}
                <div className="text-center px-6 mb-24 max-w-4xl mx-auto">
                    <h1 className="text-5xl lg:text-7xl font-bold mb-6 tracking-tight">
                        Meet <span className="font-normal">the Team</span>
                    </h1>
                    <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
                        Our Personal Trainers are experienced and highly qualified - and they're all on their own inspiring journey too. Click our photos to read more.
                    </p>
                </div>

                {/* Trainers Grid */}
                <div className="max-w-7xl mx-auto px-8 mb-32">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {trainers.map((trainer, index) => (
                            <div key={index} className="bg-white rounded-[2.5rem] p-8 pb-12 text-center hover:shadow-[0_8px_40px_rgba(0,0,0,0.06)] transition-all duration-300 group border border-gray-50">
                                <div className="mb-8 rounded-[2rem] overflow-hidden aspect-[4/5] relative">
                                    <img
                                        src={trainer.image}
                                        alt={trainer.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        style={{ objectPosition: trainer.objectPosition || 'center' }}
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{trainer.name}</h3>
                                <p className="text-gray-400 mb-8">{trainer.role}</p>

                                <div className="flex justify-center gap-4">
                                    <div className={socialIconClass}>
                                        <Facebook size={18} />
                                    </div>
                                    <div className={socialIconClass}>
                                        <Linkedin size={18} />
                                    </div>
                                    <div className={socialIconClass}>
                                        <Twitter size={18} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Core Values Section */}
                <div className="max-w-7xl mx-auto px-6 mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4">My Core Work Values</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Consectetur adipiscing elit. Odio amet egestasolm dignissim eu nunc. Id pulvinar enim volutpat tellus.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Commitment",
                                icon: BicepsFlexed,
                                desc: "Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et."
                            },
                            {
                                title: "Motivation",
                                icon: Heart,
                                desc: "Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et."
                            },
                            {
                                title: "Passion",
                                icon: Star,
                                desc: "Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada. Inol massa id tellus natoque augue in et."
                            }
                        ].map((value, index) => (
                            <div key={index} className="bg-white p-10 rounded-[2.5rem] border border-gray-50 transition-all duration-300 group hover:bg-fitness-dark-blue hover:text-white hover:shadow-xl hover:-translate-y-2 cursor-pointer">
                                <div className="mb-6 relative w-fit">
                                    <value.icon size={40} className="text-fitness-dark-blue stroke-[1.5] group-hover:text-white transition-colors duration-300" />

                                    {/* Dot Decoration - Default (Lime) */}
                                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-fitness-lime rounded-full group-hover:opacity-0 transition-opacity duration-300"></div>

                                    {/* Dot Decoration - Hover (White ring) */}
                                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                                <p className="text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                    {value.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <FooterSection />
        </div>
    );
};

export default Trainers;
