"use client";

import React from 'react';
import { PieChart, Plus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { BudgetDTO } from '@/types/budget';
import { getBudgetOverview, setBudget } from '@/services/budgetService';

const BudgetPage = () => {
    const [budgets, setBudgets] = React.useState<BudgetDTO[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [user, setUser] = React.useState<any>(null);
    const [totalSpent, setTotalSpent] = React.useState(0);
    const [totalLimit, setTotalLimit] = React.useState(0);
    const [percentage, setPercentage] = React.useState(0);

    // Set Budget UI
    const [isSettingBudget, setIsSettingBudget] = React.useState(false);
    const [newBudget, setNewBudget] = React.useState({ category: '', amount: '' });

    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            fetchBudgets(parsedUser.id);
        }
    }, []);

    const fetchBudgets = async (userId: number) => {
        try {
            const data = await getBudgetOverview(userId);
            setBudgets(data);

            const spent = data.reduce((acc: number, curr: BudgetDTO) => acc + curr.spent, 0);
            const limit = data.reduce((acc: number, curr: BudgetDTO) => acc + curr.limit, 0);

            setTotalSpent(spent);
            setTotalLimit(limit);
            setPercentage(limit > 0 ? Math.min(Math.round((spent / limit) * 100), 100) : 0);
        } catch (error) {
            console.error('Failed to load budgets');
        } finally {
            setLoading(false);
        }
    };

    const handleSetBudget = async () => {
        if (!newBudget.category || !newBudget.amount) {
            alert("Please fill all fields");
            return;
        }
        try {
            await setBudget(user.id, newBudget.category, parseFloat(newBudget.amount));
            setIsSettingBudget(false);
            setNewBudget({ category: '', amount: '' });
            fetchBudgets(user.id);
        } catch (error) {
            alert("Failed to set budget");
        }
    };

    if (loading) {
        return <div className="p-10 text-center text-gray-500">Loading budgets...</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Budget Planning</h1>
                    <p className="text-gray-500 text-sm">Track your spending against monthly limits.</p>
                </div>
                {!isSettingBudget ? (
                    <button
                        onClick={() => setIsSettingBudget(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-md shadow-indigo-200 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Set New Budget
                    </button>
                ) : (
                    <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                        <select
                            className="px-3 py-1 border rounded text-sm"
                            value={newBudget.category}
                            onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
                        >
                            <option value="">Category</option>
                            <option value="Food & Dining">Food</option>
                            <option value="Transportation">Transport</option>
                            <option value="Housing">Housing</option>
                            <option value="Utilities">Utilities</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Health">Health</option>
                            <option value="Education">Education</option>
                            <option value="Personal Care">Personal</option>
                            <option value="Savings">Savings</option>
                            <option value="Other">Other</option>
                        </select>
                        <input
                            type="number"
                            placeholder="Limit"
                            className="w-24 px-3 py-1 border rounded text-sm"
                            value={newBudget.amount}
                            onChange={(e) => setNewBudget({ ...newBudget, amount: e.target.value })}
                        />
                        <button onClick={handleSetBudget} className="px-3 py-1 bg-indigo-600 text-white rounded text-sm">Save</button>
                        <button onClick={() => setIsSettingBudget(false)} className="px-3 py-1 bg-gray-200 rounded text-sm">✕</button>
                    </div>
                )}
            </div>

            {/* Total Budget Overview */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
                        <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={440} strokeDashoffset={440 - (440 * percentage) / 100} className="text-indigo-600 transition-all duration-1000" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-gray-900">{percentage}%</span>
                        <span className="text-xs text-gray-500">Used</span>
                    </div>
                </div>
                <div className="flex-1 w-full space-y-4">
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Total Spent</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹{totalSpent.toLocaleString()}</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500 font-medium">Total Limit</p>
                            <h3 className="text-2xl font-bold text-gray-500">₹{totalLimit.toLocaleString()}</h3>
                        </div>
                    </div>
                    <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-indigo-600" />
                        You have spent <b>₹{totalSpent.toLocaleString()}</b> out of your <b>₹{totalLimit.toLocaleString()}</b> monthly limit.
                    </p>
                </div>
            </div>

            {/* Category Budgets */}
            {budgets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {budgets.map((budget, index) => (
                        <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                                    <h3 className="font-bold text-gray-900">{budget.category}</h3>
                                </div>
                                {budget.warning && (
                                    <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" /> Over Limit
                                    </span>
                                )}
                            </div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-semibold text-gray-700">₹{budget.spent.toLocaleString()}</span>
                                <span className="text-gray-400">/ ₹{budget.limit.toLocaleString()}</span>
                            </div>
                            <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-700 ${budget.warning ? 'bg-red-500' : 'bg-indigo-500'}`}
                                    style={{ width: `${budget.percentage}%` }}
                                ></div>
                            </div>
                            <p className="mt-3 text-xs text-gray-500 text-right">{budget.percentage}% Used</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-gray-500">No budgets set. Click "Set New Budget" to start planning.</p>
                </div>
            )}
        </div>
    );
};

export default BudgetPage;
