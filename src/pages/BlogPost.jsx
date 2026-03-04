import React from 'react';
import { Facebook, Linkedin, Twitter, Link as LinkIcon, ChevronRight, Quote } from 'lucide-react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';

const BlogPost = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue">
            <Navbar activePage="Blog" theme="light" />

            {/* Main Layout */}
            <main className="max-w-7xl mx-auto px-6 pt-12 pb-32">

                {/* Header */}
                <div className="mb-12">
                    <span className="text-gray-500 font-medium mb-4 block">Resource Center</span>
                    <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
                        <h1 className="text-4xl lg:text-6xl font-bold max-w-4xl leading-tight">
                            The 5 effective fitness morning routines you should follow
                        </h1>

                        {/* Social Share */}
                        <div className="flex gap-4 shrink-0">
                            {[Facebook, Linkedin, Twitter, LinkIcon].map((Icon, idx) => (
                                <button key={idx} className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-fitness-dark-blue hover:bg-gray-50 transition-colors">
                                    <Icon size={18} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Left Column - Content */}
                    <div className="lg:col-span-8 space-y-12">
                        {/* Hero Image */}
                        <div className="rounded-[2.5rem] overflow-hidden aspect-video">
                            <img
                                src="https://i.pinimg.com/1200x/66/23/e6/6623e6a9ae65af5c8bdbec5aecad7f55.jpg"
                                alt="Fitness Routine"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Article Text */}
                        <div className="text-gray-500 text-lg leading-relaxed space-y-8">
                            <p>
                                Porta purus vel volutpat id facilisis sem. Rhoncus vitae potenti tellus maecenas pellentesque viverra suspendisse. Convallis quis sem nulla ipsum sed enim quam ultricies vivamus. Dictum vehicula amet tristique imperdiet. Aliquam nullam quis aenean arcu blandit non sit amet dui.
                            </p>

                            {/* Highlighted Author Quote */}
                            <div className="pl-6 border-l-4 border-fitness-lime">
                                <h4 className="text-fitness-dark-blue font-bold text-xl mb-1">Cristofer Geidt</h4>
                                <span className="text-gray-400 text-sm">Training Coach</span>
                            </div>

                            <p>
                                A porta sed nunc amet dolor pharetra. Posuere interdum semper duis semper id. Sem sit sed sapien hendrerit phasellus non. Venenatis lectus lectus vulputate in lacus arcu. Pharetra lacus diam faucibus sapien ac egestas purus vehicula odio. Volutpat justo purus eu tortor.
                            </p>

                            <p>
                                Porta purus vel volutpat id facilisis sem. Rhoncus vitae potenti tellus maecenas pellentesque viverra suspendisse. Convallis quis sem nulla ipsum sed enim quam ultricies vivamus. Dictum vehicula amet tristique imperdiet. Aliquam nullam quis aenean arcu blandit non sit amet dui.
                            </p>

                            <p>
                                Viverra urna imperdiet non malesuada. In massa id tellus natoque augue in et, et. Suspendisse feugiat scelerisque et, viverra urna imperdiet.Vitae interdum quis lacus ut viverra.
                            </p>

                            <ul className="list-decimal pl-5 space-y-2 ml-2">
                                <li>Enim eu turpis egestas pretium aenean pharetra magna ac placerat.</li>
                                <li>Nunc semper velit netus donec commodo.</li>
                                <li>Lacus hendrerit aliquam habitant eget faucibus venenatis turpis.</li>
                            </ul>
                        </div>

                        {/* Quote Card */}
                        <div className="bg-gray-50 p-12 rounded-[2rem] relative">
                            <Quote size={48} className="text-gray-200 mb-6" fill="currentColor" />
                            <p className="text-2xl font-medium leading-relaxed mb-8 text-fitness-dark-blue">
                                Eget aliquet sit at lacinia. Magna consequat consectetur maecenas amet sagittis mi. Mattis cursus dolor amet quam commodo amet in sed dui. Risus risus sed sed lectus.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                                        alt="Wilson Dorwart"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h5 className="font-bold text-fitness-dark-blue">Wilson Dorwart</h5>
                                    <p className="text-sm text-gray-500">Training Coach</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="lg:col-span-4 space-y-16">

                        {/* Latest Articles */}
                        <div>
                            <h3 className="text-2xl font-bold mb-8">Latest articles</h3>
                            <div className="space-y-8">
                                {/* Article 1 */}
                                <div className="group cursor-pointer">
                                    <span className="text-xs font-bold uppercase tracking-wide mb-2 block">Fitness</span>
                                    <h4 className="text-xl font-bold mb-2 group-hover:text-fitness-blue transition-colors">
                                        The 5 effective fitness morning routines you should follow
                                    </h4>
                                    <span className="text-gray-400 text-sm">Juni 27, 2022</span>
                                    <div className="border-b border-gray-100 mt-8"></div>
                                </div>

                                {/* Article 2 */}
                                <div className="group cursor-pointer">
                                    <span className="text-xs font-bold uppercase tracking-wide mb-2 block">Health</span>
                                    <h4 className="text-xl font-bold mb-2 group-hover:text-fitness-blue transition-colors">
                                        8 innovative design ideas to make your resume pop
                                    </h4>
                                    <span className="text-gray-400 text-sm">Juni 27, 2022</span>
                                    <div className="border-b border-gray-100 mt-8"></div>
                                </div>

                                {/* Article 3 */}
                                <div className="group cursor-pointer">
                                    <span className="text-xs font-bold uppercase tracking-wide mb-2 block">Fitness</span>
                                    <h4 className="text-xl font-bold mb-2 group-hover:text-fitness-blue transition-colors">
                                        14 strength-specific training exercises you can do today
                                    </h4>
                                    <span className="text-gray-400 text-sm">Juni 27, 2022</span>
                                    <div className="border-b border-gray-100 mt-8"></div>
                                </div>
                            </div>
                        </div>

                        {/* Categories */}
                        <div>
                            <h3 className="text-2xl font-bold mb-8">Categories</h3>
                            <div className="space-y-4">
                                {['Fitness', 'Health', 'Recipes'].map((category) => (
                                    <div key={category} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors group">
                                        <span className="font-bold">{category}</span>
                                        <ChevronRight size={20} className="text-gray-400 group-hover:text-fitness-dark-blue transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

            </main>

            <FooterSection />
        </div>
    );
};

export default BlogPost;
