import React from 'react';
import { Wallet, Brain, PieChart, ShieldCheck, BarChart3, Cloud } from 'lucide-react';

const features = [
    {
        icon: Wallet,
        title: "Smart Expense Tracking",
        description: "Automatically categorize and track every transaction with intelligent recognition."
    },
    {
        icon: Brain,
        title: "AI Spending Insights",
        description: "Get personalized recommendations to optimize your spending patterns."
    },
    {
        icon: PieChart,
        title: "Budget Management",
        description: "Set and manage budgets with real-time alerts when you're approaching limits."
    },
    {
        icon: ShieldCheck,
        title: "Role-Based Access",
        description: "Control who sees what with granular permissions for teams and organizations."
    },
    {
        icon: BarChart3,
        title: "Advanced Analytics",
        description: "Deep dive into spending trends with interactive charts and exportable reports."
    },
    {
        icon: Cloud,
        title: "Secure & Cloud Based",
        description: "Bank-level encryption with cloud sync so your data is always safe and accessible."
    }
];

const Feature = () => {
    return (
        <section id="features" className="py-20 bg-white">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                        Features
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Everything You Need to Manage Expenses
                    </h2>
                    <p className="text-lg text-gray-600">
                        A complete financial toolkit designed to give you clarity and control over every dollar.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 border border-gray-100"
                        >
                            <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Feature;
