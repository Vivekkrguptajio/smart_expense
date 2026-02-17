import React from 'react';
import { Brain, Zap, TrendingDown, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';

const insights = [
    {
        icon: Brain,
        title: "Smart Analysis",
        text: "You spent 25% more on dining out this week. We recommend setting a weekend limit.",
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "border-purple-500/20"
    },
    {
        icon: AlertTriangle,
        title: "Budget Alert",
        text: "Entertainment budget is at 85%. You have ₹3,500 remaining for the rest of the month.",
        color: "text-amber-400",
        bg: "bg-amber-400/10",
        border: "border-amber-500/20"
    },
    {
        icon: TrendingDown,
        title: "Savings Opportunity",
        text: "Switching your utility subscriptions to annual plans could save you ₹25,000/year.",
        color: "text-emerald-400",
        bg: "bg-emerald-400/10",
        border: "border-emerald-500/20"
    }
];

const features = [
    "Machine learning spending patterns",
    "Real-time anomaly detection",
    "Predictive budget forecasting",
    "Smart subscription management"
];

const Ai = () => {
    return (
        <section className="relative py-24 bg-gray-900 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            <div className="container mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900/30 border border-indigo-500/30 text-indigo-300 mb-6">
                            <Sparkles className="w-4 h-4" />
                            <span className="text-sm font-medium">AI Technology</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Powered by <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                                Intelligent AI
                            </span>
                        </h2>

                        <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                            Our advanced AI engine analyzes your financial history to provide real-time, actionable insights that help you save more and spend wiser.
                        </p>

                        <div className="space-y-4">
                            {features.map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                                        <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                                    </div>
                                    <span className="text-gray-300 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <button className="mt-10 flex items-center gap-2 bg-white text-gray-900 px-8 py-3.5 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                            Try AI Assistant
                            <Zap className="w-4 h-4 fill-gray-900" />
                        </button>
                    </div>

                    {/* Right Content: Cards */}
                    <div className="relative">
                        <div className="space-y-6">
                            {insights.map((card, index) => (
                                <div
                                    key={index}
                                    className={`relative bg-gray-800/50 backdrop-blur-xl border ${card.border} p-6 rounded-2xl transform transition-all duration-500 hover:scale-[1.02] hover:bg-gray-800/80 group ${index === 1 ? 'lg:translate-x-8' : ''
                                        }`}
                                >
                                    <div className="flex gap-4 items-start">
                                        <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center flex-shrink-0`}>
                                            <card.icon className={`w-6 h-6 ${card.color}`} />
                                        </div>
                                        <div>
                                            <h4 className={`text-lg font-bold ${card.color} mb-1`}>{card.title}</h4>
                                            <p className="text-gray-300 text-sm leading-relaxed">{card.text}</p>
                                        </div>
                                    </div>

                                    {/* Hover Glow Effect */}
                                    <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-current ${card.color}`}></div>
                                </div>
                            ))}
                        </div>

                        {/* Decoration dots */}
                        <div className="absolute -z-10 -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-500 opacity-20 rounded-full blur-2xl"></div>
                        <div className="absolute -z-10 -left-4 -bottom-4 w-32 h-32 bg-gradient-to-br from-blue-500 to-teal-500 opacity-20 rounded-full blur-2xl"></div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Ai;
