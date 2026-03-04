import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    }
];

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="w-full bg-[#f8faff] py-24 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

                {/* Left Content */}
                <div className="flex flex-col gap-8">
                    <h2 className="text-7xl lg:text-8xl font-medium tracking-tight text-gray-900">
                        FAQs
                    </h2>
                    <p className="text-gray-500 leading-relaxed max-w-md">
                        Cras tellus ac dui at sed. Suspendisse feugiat scelerisque et, viverra urna imperdiet non malesuada.
                    </p>
                    <Link to="/programs/faq" className="bg-fitness-lime text-fitness-dark-blue font-bold px-8 py-4 rounded-full w-fit hover:bg-opacity-80 transition-opacity mt-4 shadow-lg shadow-fitness-lime/20 cursor-pointer block text-center">
                        See All FAQ
                    </Link>
                </div>

                {/* Right Content - Accordion */}
                <div className="flex flex-col gap-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Maybe your question is have been answered, check this out!
                    </h3>

                    <div className="flex flex-col gap-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border-b border-gray-200 pb-6 last:border-0"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between gap-4 text-left group"
                                >
                                    <span className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                                        {faq.question}
                                    </span>
                                    <span className="shrink-0 text-fitness-dark-blue">
                                        {openIndex === index ? <Minus size={24} strokeWidth={2.5} className="fill-current" /> : <Plus size={24} strokeWidth={2.5} />}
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

            </div>
        </section>
    );
};

export default FaqSection;
