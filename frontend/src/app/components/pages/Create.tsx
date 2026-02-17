import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const Create = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">
                <div className="relative rounded-3xl overflow-hidden px-6 py-16 md:px-16 md:py-24 text-center">

                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 z-0"></div>

                    {/* Decorative Blur Circles using CSS directly to ensure visibility */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-900 opacity-20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                    {/* Content */}
                    <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                            Start Managing Your <br className="hidden md:block" />
                            Finances Smarter Today
                        </h2>

                        <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto">
                            Join thousands of users who've already transformed their financial habits.
                        </p>

                        <div className="flex justify-center pt-4">
                            <Link
                                href="/signup"
                                className="inline-flex items-center gap-2 bg-white text-indigo-600 hover:text-indigo-700 px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg active:scale-95"
                            >
                                Create Free Account
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Create;
