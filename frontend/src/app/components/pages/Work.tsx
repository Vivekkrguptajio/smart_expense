import React from 'react';
import { Plus, TrendingUp, Lightbulb, ArrowRight } from 'lucide-react';

const steps = [
    {
        order: "01",
        icon: Plus,
        title: "Add Transactions",
        description: "Quickly log your income and expenses manually or connect your bank for auto-import."
    },
    {
        order: "02",
        icon: TrendingUp,
        title: "Analyze Spending",
        description: "View detailed breakdowns, trends, and patterns in your financial behavior."
    },
    {
        order: "03",
        icon: Lightbulb,
        title: "Get AI Suggestions",
        description: "Receive smart recommendations to save more, spend wisely, and meet your goals."
    }
];

const Work = () => {
    return (
        <section id="how-it-works" className="py-20 bg-gray-50/50">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                        HOW IT WORKS
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Three Simple Steps to Financial Clarity
                    </h2>
                </div>

                {/* Steps Grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center relative z-10">

                            {/* Step Number Badge (Desktop) - Positioning it like the image */}
                            <div className="hidden md:flex absolute top-0 -right-1/4 w-full justify-center items-center pointer-events-none">
                                {/* We render the arrow/line for the first two items */}
                                {index < steps.length - 1 && (
                                    <div className="w-full h-[1px] bg-gray-200 relative top-6">
                                        <ArrowRight className="absolute -right-2 -top-2 w-5 h-5 text-gray-300" />
                                    </div>
                                )}
                            </div>

                            {/* Icon Container */}
                            <div className="relative mb-8">
                                <div className="w-20 h-20 bg-indigo-600 rounded-3xl rotate-3 flex items-center justify-center shadow-xl shadow-indigo-200 transition-transform hover:rotate-6 duration-300">
                                    <step.icon className="w-9 h-9 text-white -rotate-3" />
                                </div>

                                {/* Number Bubble */}
                                <div className="absolute -top-4 -right-10 w-10 h-10 rounded-full bg-white border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm shadow-sm">
                                    {step.order}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                                {step.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Work;
