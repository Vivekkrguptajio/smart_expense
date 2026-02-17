"use client";

import React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/services/api';
import { Lock, Mail, ArrowRight, Loader2, Sparkles, Github, Chrome } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';

const LoginPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const user = await login(formData);
            if (user) {
                localStorage.setItem('user', JSON.stringify(user));
                toast.success('Login successful!');
                router.push('/dashboard');
            }
        } catch (err) {
            toast.error('Invalid email or password');
            setError('Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen flex text-gray-900 bg-white">
            {/* Left Side - Visual */}
            <div className="hidden lg:flex w-1/2 bg-gray-900 relative overflow-hidden items-center justify-center p-12">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-[10%] left-[10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px]"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-white max-w-lg">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/50">
                        <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                        Welcome Back to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Smart Expenses</span>
                    </h1>
                    <p className="text-lg text-gray-300 leading-relaxed mb-8">
                        Your financial dashboard is ready. Log in to track expenses, view AI insights, and manage your budget efficiently.
                    </p>

                    {/* Testimonial/Stats */}
                    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-700"></div>
                                ))}
                            </div>
                            <p className="font-medium">Joined by 10,000+ users</p>
                        </div>
                        <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-green-400 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white relative">
                <div className="w-full max-w-md space-y-8">

                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-gray-900">Sign In</h2>
                        <p className="mt-2 text-gray-500">
                            New here? <Link href="/auth/signup" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">Create an account</Link>
                        </p>
                        {error && <p className="mt-2 text-red-600 text-sm">{error}</p>}
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>

                        <div className="space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-sm hover:border-gray-400"
                                        placeholder="you@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-sm hover:border-gray-400"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors">Forgot password?</a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all hover:-translate-y-0.5"
                            >
                                Sign in
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </button>
                        </div>

                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button className="w-full inline-flex justify-center py-3 px-4 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition-all">
                            <Chrome className="w-5 h-5 mr-2" />
                            Google
                        </button>
                        <button className="w-full inline-flex justify-center py-3 px-4 border border-gray-200 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 transition-all">
                            <Github className="w-5 h-5 mr-2" />
                            GitHub
                        </button>
                    </div>

                    <p className="mt-8 text-center text-xs text-gray-400">
                        &copy; 2026 Smart Expenses. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    );
};

export default LoginPage;
