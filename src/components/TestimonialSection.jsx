import React, { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        text: "Eget aliquet sit at lacinia. Magna consequat consectetur maecenas amet sagittis mi. Mattis cursus dolor amet quam commodo amet in sed dui. Risus risus sed sed lectus.",
        author: "Davis Rosser",
        role: "Member",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3000&auto=format&fit=crop"
    },
    {
        id: 2,
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
        author: "Sarah Johnson",
        role: "Athlete",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3000&auto=format&fit=crop"
    },
    {
        id: 3,
        text: "Fitness is not about being better than someone else. It about being better than you were yesterday. This gym helped me achieve that.",
        author: "Michael Chen",
        role: "Bodybuilder",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=3000&auto=format&fit=crop"
    }
];

const TestimonialSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="w-full bg-[#f8faff] py-24 px-6">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">

                {/* Header */}
                <span className="border border-blue-100 bg-white text-blue-600 font-bold px-6 py-2 rounded-full text-sm mb-6 shadow-sm">
                    Review
                </span>
                <h2 className="text-4xl lg:text-5xl font-bold text-fitness-dark-blue leading-tight mb-16">
                    What Our Happy <br /> Clients Say
                </h2>

                {/* Testimonial Card */}
                <div className="relative w-full">
                    {/* Quote Icon */}
                    <div className="absolute -top-10 -left-4 lg:-left-12 opacity-10">
                        <Quote size={80} className="text-gray-400 rotate-180 fill-current" />
                    </div>

                    <div className="flex flex-col items-center">
                        <span className="text-gray-400 text-sm font-semibold tracking-wide self-start pl-1 lg:pl-0 mb-4">Member Review</span>

                        <p className="text-gray-600 text-lg lg:text-2xl leading-relaxed text-left font-medium mb-12">
                            {testimonials[currentIndex].text}
                        </p>

                        {/* Author Info */}
                        <div className="flex items-center gap-4 self-start">
                            <img
                                src={testimonials[currentIndex].image}
                                alt={testimonials[currentIndex].author}
                                className="w-14 h-14 rounded-full object-cover grayscale"
                            />
                            <div className="text-left">
                                <h4 className="font-bold text-fitness-dark-blue text-lg">{testimonials[currentIndex].author}</h4>
                                <p className="text-gray-500 text-sm">{testimonials[currentIndex].role}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-8 mt-16">
                    <button
                        onClick={prevTestimonial}
                        className="text-gray-400 hover:text-fitness-dark-blue transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                            <div
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-blue-600 w-6' : 'bg-gray-200'
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={nextTestimonial}
                        className="text-fitness-dark-blue hover:text-blue-600 transition-colors"
                    >
                        <ArrowRight size={24} />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default TestimonialSection;
