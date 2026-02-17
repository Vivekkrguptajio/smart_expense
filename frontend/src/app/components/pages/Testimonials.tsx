import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        quote: "Smart Expenses completely changed how I manage my finances. The AI insights helped me save over $2,000 in just three months!",
        name: "Sarah Chen",
        role: "Freelance Designer",
        initials: "SC",
        color: "bg-indigo-600"
    },
    {
        quote: "The best expense tracker I've ever used. The dashboard is gorgeous, and the team access feature is perfect for our small company.",
        name: "Marcus Johnson",
        role: "Startup Founder",
        initials: "MJ",
        color: "bg-purple-600"
    },
    {
        quote: "I love the budget warnings and spending breakdowns. It's like having a personal financial advisor in my pocket.",
        name: "Emily Rodriguez",
        role: "Product Manager",
        initials: "ER",
        color: "bg-pink-600"
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                        TESTIMONIALS
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Loved by Thousands
                    </h2>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col h-full">

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-gray-600 leading-relaxed mb-8 flex-grow italic">
                                &quot;{item.quote}&quot;
                            </p>

                            {/* User Info */}
                            <div className="flex items-center gap-4 mt-auto">
                                <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-100`}>
                                    {item.initials}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{item.name}</h4>
                                    <p className="text-sm text-gray-500">{item.role}</p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
