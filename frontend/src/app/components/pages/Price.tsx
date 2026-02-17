import React from 'react';
import { Check, IndianRupee } from 'lucide-react';

const plans = [
    {
        name: "Free",
        description: "Perfect for personal use",
        price: "0",
        features: [
            "50 transactions/month",
            "Basic analytics",
            "1 budget category",
            "Mobile app access"
        ],
        highlighted: false,
        buttonText: "Get Started",
        buttonStyle: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200"
    },
    {
        name: "Pro",
        description: "For power users & freelancers",
        price: "499",
        features: [
            "Unlimited transactions",
            "AI spending insights",
            "Unlimited budgets",
            "Advanced analytics",
            "Export reports",
            "Priority support"
        ],
        highlighted: true,
        buttonText: "Start Free Trial",
        buttonStyle: "bg-white text-indigo-600 hover:bg-gray-50"
    },
    {
        name: "Business",
        description: "For teams & organizations",
        price: "1,499",
        features: [
            "Everything in Pro",
            "Team collaboration",
            "Role-based access",
            "Custom categories",
            "API access",
            "Dedicated support"
        ],
        highlighted: false,
        buttonText: "Contact Sales",
        buttonStyle: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200"
    }
];

const Price = () => {
    return (
        <section id="pricing" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                        PRICING
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-lg text-gray-600">
                        No hidden fees. Cancel anytime.
                    </p>
                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-7xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-2xl p-8 transition-transform duration-300 ${plan.highlighted
                                ? 'bg-indigo-600 text-white shadow-2xl scale-105 md:-mt-4 border-none z-10'
                                : 'bg-white text-gray-900 shadow-lg border border-gray-100'
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-indigo-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wide">
                                    Most Popular
                                </div>
                            )}

                            <h3 className={`text-xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                                {plan.name}
                            </h3>
                            <p className={`text-sm mb-6 ${plan.highlighted ? 'text-indigo-100' : 'text-gray-500'}`}>
                                {plan.description}
                            </p>

                            <div className="flex items-baseline mb-8">
                                <IndianRupee className={`w-6 h-6 self-start mt-1 ${plan.highlighted ? 'text-indigo-200' : 'text-gray-400'}`} />
                                <span className={`text-5xl font-extrabold tracking-tight ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                                    {plan.price}
                                </span>
                                <span className={`ml-1 text-sm font-medium ${plan.highlighted ? 'text-indigo-100' : 'text-gray-500'}`}>
                                    /month
                                </span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? 'text-indigo-200' : 'text-green-500'}`} />
                                        <span className={`text-sm ${plan.highlighted ? 'text-indigo-50' : 'text-gray-600'}`}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 px-6 rounded-xl font-bold transition-all shadow-md active:scale-95 ${plan.buttonStyle}`}>
                                {plan.buttonText}
                            </button>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Price;
