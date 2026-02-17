"use client";

import React from 'react';
import { Brain, TrendingUp, AlertTriangle, Lightbulb, ArrowRight, Sparkles } from 'lucide-react';

const AiInsightsPage = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        AI Financial Insights
                        <Sparkles className="w-5 h-5 text-indigo-500" />
                    </h1>
                    <p className="text-gray-500 text-sm">Personalized recommendations powered by your spending habits.</p>
                </div>
                <div className="px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-lg border border-indigo-100">
                    Last Analysis: Just now
                </div>
            </div>

            {/* Top Insight Highlight */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
                        <Brain className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">Spending Alert: Subscription Costs</h3>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                            We noticed a 15% increase in your entertainment subscriptions this month. You're currently paying for 3 services you haven't used in 2 weeks. Canceling them could save you ₹850/month.
                        </p>
                    </div>
                    <button className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg hover:bg-indigo-50 transition-colors whitespace-nowrap">
                        View Details
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Spending Trends */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900">Positive Trends</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <h4 className="font-bold text-gray-900 text-sm mb-1">Reduced Dining Out</h4>
                            <p className="text-xs text-gray-500">
                                Great job! You've spent 20% less on restaurants compared to last month.
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <h4 className="font-bold text-gray-900 text-sm mb-1">Savings Goal on Track</h4>
                            <p className="text-xs text-gray-500">
                                You are consistently saving 15% of your income. Keep it up!
                            </p>
                        </div>
                    </div>
                </div>

                {/* Areas for Improvement */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-900">Potential Risks</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                            <h4 className="font-bold text-gray-900 text-sm mb-1">Rent to Income Ratio</h4>
                            <p className="text-xs text-gray-500">
                                Your rent is taking up 40% of your income. Recommended limit is 30%.
                            </p>
                        </div>
                        <div className="p-4 bg-orange-50/50 rounded-xl border border-orange-100">
                            <h4 className="font-bold text-gray-900 text-sm mb-1">Unusual Transport Spike</h4>
                            <p className="text-xs text-gray-500">
                                Transport costs are higher this week due to multiple Uber rides.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Smart Tips */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                        <Lightbulb className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">Actionable Tips</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors group cursor-pointer">
                        <h4 className="font-bold text-gray-800 text-sm mb-2 group-hover:text-indigo-600 transition-colors">Switch Energy Provider</h4>
                        <p className="text-xs text-gray-500 mb-4">Based on your utility bills, you could save ~₹400/mo by switching.</p>
                        <div className="flex items-center text-xs font-bold text-indigo-600">
                            Learn How <ArrowRight className="w-3 h-3 ml-1" />
                        </div>
                    </div>
                    <div className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors group cursor-pointer">
                        <h4 className="font-bold text-gray-800 text-sm mb-2 group-hover:text-indigo-600 transition-colors">Maximize Credit Rewards</h4>
                        <p className="text-xs text-gray-500 mb-4">Use your HDFC card for dining to get 5% cashback.</p>
                        <div className="flex items-center text-xs font-bold text-indigo-600">
                            See Cards <ArrowRight className="w-3 h-3 ml-1" />
                        </div>
                    </div>
                    <div className="border border-gray-100 rounded-xl p-4 hover:border-indigo-200 transition-colors group cursor-pointer">
                        <h4 className="font-bold text-gray-800 text-sm mb-2 group-hover:text-indigo-600 transition-colors">Start an Emergency Fund</h4>
                        <p className="text-xs text-gray-500 mb-4">You have surplus cash this month. Moving ₹5k to savings is recommended.</p>
                        <div className="flex items-center text-xs font-bold text-indigo-600">
                            Do it now <ArrowRight className="w-3 h-3 ml-1" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiInsightsPage;
