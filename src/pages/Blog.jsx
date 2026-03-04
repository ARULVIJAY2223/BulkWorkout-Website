import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';
import { Link } from 'react-router-dom';

const Blog = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filters = ['All', 'Fitness', 'Health', 'Recipes'];

    const articles = [
        {
            id: 1,
            title: "The 5 effective fitness morning routines you should follow",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Fitness",
            image: "https://i.pinimg.com/1200x/66/23/e6/6623e6a9ae65af5c8bdbec5aecad7f55.jpg"
        },
        {
            id: 2,
            title: "The interesting mental health benefits of exercise",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Health",
            image: "https://i.pinimg.com/736x/95/78/73/957873c0b7fd84503c32115375adf967.jpg"
        },
        {
            id: 3,
            title: "14 strength-specific training exercises you can do today",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Fitness",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 4,
            title: "The interesting mental health benefits of exercise",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Health",
            image: "https://i.pinimg.com/736x/aa/fe/15/aafe1585190d599564ecc822401bcec8.jpg"
        },
        {
            id: 5,
            title: "14 strength-specific training exercises you can do today",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Fitness",
            image: "https://i.pinimg.com/736x/d9/67/50/d96750e3f9653d9a6a6fa1c8e045a32f.jpg"
        },
        {
            id: 6,
            title: "The 5 effective fitness morning routines you should follow",
            excerpt: "Suspendisse feugiat scelerisque et, viverra urna urna imperdiet non malesuada...",
            date: "Nov 22, 2022",
            category: "Fitness",
            image: "https://i.pinimg.com/1200x/6a/a0/9c/6aa09c9d3462204478db3ec0f3f04fc2.jpg"
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue">
            <Navbar activePage="Blog" theme="light" />

            <main className="max-w-7xl mx-auto px-6 pt-12 pb-32">
                {/* Header Section */}
                <div className="mb-16">
                    <span className="inline-block px-4 py-2 rounded-full border border-gray-100 text-fitness-blue text-sm font-medium mb-6">
                        Resource Center
                    </span>
                    <h1 className="text-5xl lg:text-7xl font-medium tracking-tight">
                        Featured <span className="font-light">News</span>
                    </h1>
                </div>

                {/* Featured Articles Top Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                    {/* Main Feature */}
                    <Link to="/blog/post" className="group cursor-pointer block">
                        <div className="rounded-[2rem] overflow-hidden mb-6 aspect-video relative">
                            <img
                                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                                alt="Featured"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    </Link>

                    {/* Side Features */}
                    <div className="flex flex-col gap-8 justify-center">
                        <Link to="/blog/post" className="flex gap-6 group cursor-pointer block">
                            <div className="w-48 h-32 rounded-2xl overflow-hidden shrink-0">
                                <img
                                    src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                    alt="Thumbnail"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="text-gray-400 text-sm mb-2">Nov 22, 2022</span>
                                <h3 className="text-xl font-bold leading-tight mb-2 group-hover:text-fitness-blue transition-colors">
                                    The interesting mental health benefits of exercise
                                </h3>
                            </div>
                        </Link>

                        <Link to="/blog/post" className="flex gap-6 group cursor-pointer block">
                            <div className="w-48 h-32 rounded-2xl overflow-hidden shrink-0">
                                <img
                                    src="https://i.pinimg.com/736x/1b/e2/4f/1be24f0ae34aa97015db8c28c7b446db.jpg"
                                    alt="Thumbnail"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="text-gray-400 text-sm mb-2">Nov 22, 2022</span>
                                <h3 className="text-xl font-bold leading-tight mb-2 group-hover:text-fitness-blue transition-colors">
                                    The interesting mental health benefits of exercise
                                </h3>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Filter Section */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
                    <h2 className="text-3xl md:text-4xl font-bold">Topic Match For You</h2>
                    <div className="flex gap-4">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === filter
                                    ? 'bg-fitness-lime text-fitness-dark-blue'
                                    : 'text-gray-500 hover:text-fitness-dark-blue hover:bg-gray-50'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mb-24">
                    {articles.map((article) => (
                        <Link to="/blog/post" key={article.id} className="group cursor-pointer flex flex-col h-full block text-left">
                            <div className="rounded-[2rem] overflow-hidden mb-6 aspect-[4/3] relative">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6 flex items-end font-bold text-6xl text-white/20">0{article.id > 3 ? 4 : article.id}</div>
                            </div>

                            <div className="flex justify-between items-center mb-3">
                                <span className="font-bold text-sm tracking-wide uppercase text-fitness-dark-blue">{article.category}</span>
                                <span className="text-gray-400 text-sm">{article.date}</span>
                            </div>

                            <h3 className="text-2xl font-bold mb-4 leading-tight group-hover:text-fitness-blue transition-colors">
                                {article.title}
                            </h3>

                            <p className="text-gray-500 mb-6 leading-relaxed line-clamp-3">
                                {article.excerpt}
                            </p>

                            <div className="mt-auto flex items-center gap-2 text-fitness-blue font-bold text-sm group-hover:gap-3 transition-all">
                                Read More <ArrowRight size={16} strokeWidth={3} />
                            </div>
                        </Link>
                    ))}
                </div>

            </main>

            {/* Discover Potential CTA */}
            <div className="bg-fitness-blue w-full py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Discover Your Potential</h2>
                            <p className="text-white/70 text-lg leading-relaxed">
                                Workout was started by James and Mount in 2012. It's our mission to help people in Denver get fit, stay healthy, and live life on their terms without fitness being an obstacle.
                            </p>
                        </div>
                        <button className="px-10 py-4 bg-fitness-lime text-fitness-dark-blue font-bold rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-fitness-lime/20 shrink-0">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>

            <FooterSection />
        </div>
    );
};

export default Blog;
