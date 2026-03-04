import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';
import { Plus, Minus } from 'lucide-react';

const FaqPage = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    const faqs = [
        {
            question: "Do I need previous experience for your classes?",
            answer: "Convallis quis sem nulla ipsum sed enim quam ultricies vivamus. Dictum vehicula amet tristique imperdiet. Aliquam nullam quis aenean arcu blandit non sit amet dui.",
        },
        {
            question: "Do you offer a trial class for any of your classes?",
            answer: "Yes, we offer a free trial class for new members to experience our training programs firsthand.",
        },
        {
            question: "How long is the class duration?",
            answer: "Most of our classes run for 60 minutes, including warm-up and cool-down sessions.",
        },
        {
            question: "Do you offer on-site classes, or just virtual classes?",
            answer: "We offer both! You can join us at our facility or tune in from home via our live streams.",
        },
        {
            question: "Do you offer 1-on-1 classes and personal training?",
            answer: "Absolutely. Our certified trainers are available for personalized 1-on-1 sessions tailored to your goals.",
        },
        {
            question: "Can I customize my workout plan on this website?",
            answer: "Yes, our programs allow for customization based on your fitness level and available equipment.",
        },
        {
            question: "Can I customize my workout plan on this website?",
            answer: "You can adjust intensity, duration, and frequency to match your specific needs.",
        },
        {
            question: "Are the workouts on this website suitable for beginners?",
            answer: "We have dedicated programs designed specifically for beginners to help build a strong foundation.",
        },
        {
            question: "Are there any cost associated with using this website?",
            answer: "We offer both free and premium content. Premium membership unlocks exclusive programs and features.",
        },
        {
            question: "Is it necessary to have any equipment to do the workouts on this website?",
            answer: "Many workouts require no equipment, while others may use standard gym gear tailored to the program.",
        },
        {
            question: "Are there any personal trainers available on this website?",
            answer: "Yes, you can connect with certified trainers for guidance and support through our platform.",
        },
        {
            question: "Are there any videos available on this website?",
            answer: "All our exercises come with high-quality video demonstrations to ensure proper form.",
        },
        {
            question: "Are there any videos available on this website?",
            answer: "Our video library is extensive and covers modifications for different skill levels.",
        },
        {
            question: "Is this website available on mobile?",
            answer: "Yes, our website is fully responsive and works seamlessly on all mobile devices.",
        },
        {
            question: "What is the best way to start a fitness routine?",
            answer: "Start with our beginner program and consistency is key. Listen to your body and progress gradually.",
        },
        {
            question: "How often should I exercise?",
            answer: "For general health, aim for at least 150 minutes of moderate activity per week, but listen to your body.",
        },
        {
            question: "What are the best exercises for weight loss?",
            answer: "A combination of cardio and strength training is generally most effective for sustainable weight loss.",
        },
        {
            question: "How can I stay motivated to exercise?",
            answer: "Set realistic goals, track your progress, and find a workout buddy or community to keep you accountable.",
        },
        {
            question: "What are some common mistakes people make when starting a fitness routine?",
            answer: "Doing too much too soon, skipping warm-ups, and neglecting recovery are common pitfalls to avoid.",
        },
        {
            question: "How can I prevent injury while exercising?",
            answer: "Proper form, adequate warm-up, and listening to your body's signals are crucial for injury prevention.",
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-fitness-dark-blue">
            <Navbar activePage="Programs" theme="light" />

            <main className="max-w-4xl mx-auto px-6 pt-32 pb-40">
                {/* Header */}
                <div className="text-center mb-24">
                    <h1 className="text-6xl lg:text-8xl font-medium tracking-tight mb-8">FAQs</h1>
                    <p className="text-gray-400 max-w-lg mx-auto">
                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada.
                    </p>
                </div>

                <div className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold mb-8">
                        Maybe your question is have been answered, check this out!
                    </h2>

                    <div className="flex flex-col gap-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border-b border-gray-100 pb-6 last:border-0"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between gap-4 text-left group"
                                >
                                    <span className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                        {faq.question}
                                    </span>
                                    <span className="shrink-0 text-fitness-dark-blue">
                                        {openIndex === index
                                            ? <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center"><Minus size={16} strokeWidth={3} /></div>
                                            : <div className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center"><Plus size={16} strokeWidth={3} /></div>
                                        }
                                    </span>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <p className="text-gray-500 leading-relaxed text-sm lg:text-base">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Form Section */}
                <div className="mt-40 text-center max-w-2xl mx-auto">
                    <h2 className="text-5xl lg:text-7xl font-medium mb-4">
                        How can we <span className="font-bold">help you?</span>
                    </h2>
                    <p className="text-gray-400 mb-12">
                        Fill up the form and our team will get back to you with in 24 hours.
                    </p>

                    <form className="text-left space-y-8">
                        <div>
                            <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Full Name</label>
                            <input
                                type="text"
                                placeholder="What's your Name?"
                                className="w-full px-6 py-4 rounded-full border border-gray-100 focus:outline-none focus:border-fitness-blue placeholder-gray-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Email</label>
                            <input
                                type="email"
                                placeholder="What's your Email?"
                                className="w-full px-6 py-4 rounded-full border border-gray-100 focus:outline-none focus:border-fitness-blue placeholder-gray-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-fitness-dark-blue mb-2 ml-1">Message</label>
                            <textarea
                                placeholder="Write your message..."
                                rows="4"
                                className="w-full px-6 py-4 rounded-[2rem] border border-gray-100 focus:outline-none focus:border-fitness-blue placeholder-gray-300 resize-none"
                            ></textarea>
                        </div>

                        <div className="flex justify-end">
                            <button type="button" className="bg-fitness-lime text-fitness-dark-blue font-bold px-10 py-4 rounded-full hover:bg-opacity-90 transition-all shadow-lg shadow-fitness-lime/20 cursor-pointer">
                                Submit Question
                            </button>
                        </div>
                    </form>
                </div>

            </main>

            <FooterSection />
        </div>
    );
};

export default FaqPage;
