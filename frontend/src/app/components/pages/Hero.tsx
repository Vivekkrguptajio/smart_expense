import React from 'react';
import { ArrowRight, Play, TrendingUp, CheckCircle } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative bg-gray-50 pt-24 pb-40 lg:pt-36 lg:pb-60 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-[10%] -left-[5%] w-[40%] h-[40%] bg-purple-200/50 rounded-full blur-[100px] opacity-60"></div>
                <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-blue-100/60 rounded-full blur-[100px] opacity-50"></div>
            </div>

            <div className="container mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* ... (Left content remains the same, but implicit in this replacement if I don't touch it? No, I need to include it or target specific lines. The user instruction implies replacing the WHOLE section structure or just the updated parts. I'll replace the wrapper to update padding and add the wave at the end) */}

                    {/* Left Column: Content */}
                    <div className="max-w-2xl">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 shadow-sm mb-6">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            <span className="text-sm font-medium text-gray-600">AI-Powered Finance Management</span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
                            Take Control of <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Your Money</span> with AI
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                            Track expenses, manage budgets, and get AI-powered financial insights in one powerful dashboard.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 mb-10">
                            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-medium transition-all shadow-xl shadow-indigo-200 hover:shadow-2xl hover:-translate-y-1">
                                Get Started
                                <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-medium border border-gray-200 transition-all shadow-sm hover:shadow-md">
                                <Play className="w-4 h-4 fill-current" />
                                View Demo
                            </button>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-gray-500">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                Free to start
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                No credit card
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                14-day trial
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Dashboard Visual */}
                    <div className="relative lg:ml-auto w-full max-w-lg lg:max-w-none">
                        {/* Main Tablet Container */}
                        <div className="relative bg-gray-900 rounded-[2rem] p-2 shadow-2xl border-4 border-gray-800 [transform:perspective(2000px)_rotateY(-12deg)_rotateX(6deg)] hover:[transform:perspective(2000px)_rotateY(-8deg)_rotateX(4deg)] transition-transform duration-500 z-10">
                            {/* Screen Content */}
                            <div className="bg-slate-900 rounded-[1.5rem] overflow-hidden relative aspect-[4/3] w-full">
                                {/* Gradient Bg */}
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/40 to-slate-900"></div>
                                {/* Header */}
                                <div className="absolute top-0 left-0 w-full h-8 bg-slate-800/50 flex items-center px-4 justify-between border-b border-white/5">
                                    <div className="flex gap-1.5">
                                        <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                                    </div>
                                </div>
                                {/* Dashboard */}
                                <div className="absolute top-8 bottom-0 left-0 w-full flex p-4 gap-4">
                                    {/* Sidebar */}
                                    <div className="w-16 hidden sm:flex flex-col gap-4 py-2 opacity-50">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <div key={i} className="w-8 h-8 rounded-lg bg-white/10 mx-auto"></div>
                                        ))}
                                    </div>
                                    {/* Grid */}
                                    <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-4">
                                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col justify-between">
                                            <div className="h-4 w-20 bg-white/20 rounded mb-2"></div>
                                            <div className="flex items-end gap-2 h-24 mt-auto">
                                                {[30, 50, 40, 70, 50, 80].map((h, i) => (
                                                    <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-sm opacity-80"></div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex items-center justify-center relative">
                                            <div className="w-24 h-24 rounded-full border-4 border-indigo-500/30 flex items-center justify-center relative">
                                                <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-indigo-500 border-b-transparent border-l-transparent rotate-45"></div>
                                                <span className="text-white font-bold text-lg">360</span>
                                            </div>
                                        </div>
                                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 col-span-2 flex items-center justify-between">
                                            <div>
                                                <div className="h-3 w-24 bg-white/20 rounded mb-2"></div>
                                                <div className="h-6 w-32 bg-white/10 rounded"></div>
                                            </div>
                                            <div className="h-10 w-10 bg-green-500/20 rounded-lg"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Floating Card */}
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce-slow">
                                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <TrendingUp className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium">Savings</p>
                                    <p className="text-lg font-bold text-gray-900">+24.5%</p>
                                </div>
                            </div>
                        </div>
                        {/* Glow */}
                        <div className="absolute inset-0 bg-indigo-600/20 blur-3xl -z-10 rounded-full transform rotate-12 scale-90"></div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave Divider */}
            <div className="absolute bottom-0 left-0 w-full leading-none z-0">
                <svg className="block w-full h-16 md:h-24 lg:h-32" viewBox="0 0 1440 320" preserveAspectRatio="none">
                    <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
