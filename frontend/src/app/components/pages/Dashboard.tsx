import React from 'react';
import { IndianRupee, CreditCard, Wallet, TrendingUp, TrendingDown, MoreHorizontal, ArrowUpRight } from 'lucide-react';

const Dashboard = () => {
    return (
        <section id="dashboard" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 sm:px-12 lg:px-20">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2 block">
                        DASHBOARD
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Beautiful & Powerful <span className="text-indigo-600">Dashboard</span>
                    </h2>
                    <p className="text-lg text-gray-600">
                        Everything you need at a glance — interactive charts, real-time data, and actionable metrics.
                    </p>
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Metric Cards - Spanning full width on mobile/tablet, top row on desktop */}
                    <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Income Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                                    <IndianRupee className="w-6 h-6" />
                                </div>
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                                    <TrendingUp className="w-3 h-3" /> +12%
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-1">₹28,300</h3>
                            <p className="text-gray-500 text-sm">Total Income</p>
                        </div>

                        {/* Expenses Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                                    <CreditCard className="w-6 h-6" />
                                </div>
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                                    <TrendingDown className="w-3 h-3" /> -5%
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-1">₹18,900</h3>
                            <p className="text-gray-500 text-sm">Total Expenses</p>
                        </div>

                        {/* Savings Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                                    <Wallet className="w-6 h-6" />
                                </div>
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium">
                                    <ArrowUpRight className="w-3 h-3" /> +24%
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-1">₹9,400</h3>
                            <p className="text-gray-500 text-sm">Net Savings</p>
                        </div>
                    </div>

                    {/* Chart Area - 2 cols on desktop */}
                    <div className="col-span-1 lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-gray-100 relative overflow-hidden flex flex-col">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h4 className="text-lg font-bold text-gray-900">Income vs Expenses</h4>
                                <div className="flex gap-4 mt-2">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                        <span className="text-xs text-gray-500 font-medium">Income</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                        <span className="text-xs text-gray-500 font-medium">Expenses</span>
                                    </div>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        {/* CSS Bar Chart */}
                        <div className="flex-grow flex items-end justify-between gap-2 h-64 w-full">

                            {/* Jan */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '45%' }}>
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹32k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '35%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹24k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Jan</span>
                            </div>

                            {/* Feb */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '52%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹36k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '30%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹21k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Feb</span>
                            </div>

                            {/* Mar */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '48%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹34k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '42%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹29k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Mar</span>
                            </div>

                            {/* Apr */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '65%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹45k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '38%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹26k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Apr</span>
                            </div>

                            {/* May */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '58%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹40k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '32%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹22k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">May</span>
                            </div>

                            {/* Jun */}
                            <div className="flex flex-col items-center gap-2 group w-full">
                                <div className="flex items-end gap-1 h-48 w-full justify-center">
                                    <div className="w-3 md:w-6 bg-emerald-500 rounded-t-lg transition-all duration-500 hover:bg-emerald-600 relative group-hover:scale-y-105 origin-bottom" style={{ height: '75%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹52k</div>
                                    </div>
                                    <div className="w-3 md:w-6 bg-red-400 rounded-t-lg transition-all duration-500 hover:bg-red-500 relative group-hover:scale-y-105 origin-bottom" style={{ height: '40%' }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">₹28k</div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-medium">Jun</span>
                            </div>

                        </div>
                    </div>

                    {/* Donut Chart - 1 col on desktop */}
                    <div className="col-span-1 bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-6">
                            <h4 className="text-lg font-bold text-gray-900">Spending Breakdown</h4>
                            <button className="text-gray-400 hover:text-gray-600">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="relative w-48 h-48 mx-auto my-4">
                            {/* CSS Conic Gradient Ring */}
                            <div className="w-full h-full rounded-full"
                                style={{
                                    background: `conic-gradient(
                                        #818cf8 0% 35%, 
                                        #34d399 35% 60%, 
                                        #f472b6 60% 85%, 
                                        #fbbf24 85% 100%
                                    )`
                                }}
                            ></div>
                            {/* Inner White Circle to make it a donut */}
                            <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center flex-col shadow-inner">
                                <span className="text-3xl font-bold text-gray-900">65%</span>
                                <span className="text-xs text-gray-500 font-medium">Essential</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-indigo-400"></span>
                                <span className="text-sm text-gray-600">Housing</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                                <span className="text-sm text-gray-600">Food</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-pink-400"></span>
                                <span className="text-sm text-gray-600">Shopping</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                                <span className="text-sm text-gray-600">Other</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Dashboard;
