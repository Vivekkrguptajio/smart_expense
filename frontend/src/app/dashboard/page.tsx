"use client";

import React from 'react';
import Link from 'next/link';
import { IndianRupee, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Plus, Calendar, DollarSign, Wallet } from 'lucide-react';
import { DashboardSummary } from '@/types/dashboard';
import { Transaction } from '@/types/transaction';
import { getDashboardSummary } from '@/services/dashboardService';
import { getTransactions } from '@/services/transactionService';

import { Goal } from '@/types/goal';
import { getGoals, createGoal, addSavings } from '@/services/goalService';
import { RecurringExpense } from '@/types/recurring';
import { getRecurringExpenses, createRecurringExpense, payRecurringExpense } from '@/services/recurringService';

const DashboardPage = () => {
    const [summary, setSummary] = React.useState<DashboardSummary | null>(null);
    const [recentTransactions, setRecentTransactions] = React.useState<Transaction[]>([]);
    const [goal, setGoal] = React.useState<Goal | null>(null);
    const [recurringExpenses, setRecurringExpenses] = React.useState<RecurringExpense[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [user, setUser] = React.useState<any>(null);

    // Goal UI State
    const [isCreatingGoal, setIsCreatingGoal] = React.useState(false);
    const [isAddingSavings, setIsAddingSavings] = React.useState(false);
    const [newGoal, setNewGoal] = React.useState({ name: '', targetAmount: '' });
    const [savingsAmount, setSavingsAmount] = React.useState('');

    // Recurring UI State
    const [isAddingRecurring, setIsAddingRecurring] = React.useState(false);
    const [newRecurring, setNewRecurring] = React.useState({ name: '', amount: '', category: '' });

    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            fetchDashboardData(parsedUser.id);
        }
    }, []);

    const fetchDashboardData = async (userId: number) => {
        try {
            const [summaryData, transactionsData, goalsData, recurringData] = await Promise.all([
                getDashboardSummary(userId),
                getTransactions(userId),
                getGoals(userId),
                getRecurringExpenses(userId)
            ]);
            setSummary(summaryData);
            setRecentTransactions(transactionsData.slice(0, 5));
            if (goalsData && goalsData.length > 0) {
                setGoal(goalsData[0]);
            }
            setRecurringExpenses(recurringData);
        } catch (error) {
            console.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateGoal = async () => {
        if (!processGoalInput()) return;
        try {
            await createGoal(user.id, {
                name: newGoal.name,
                targetAmount: parseFloat(newGoal.targetAmount),
                currentAmount: 0,
                deadline: new Date().toISOString().split('T')[0]
            });
            setIsCreatingGoal(false);
            setNewGoal({ name: '', targetAmount: '' });
            fetchDashboardData(user.id);
        } catch (error) {
            alert('Failed to create goal');
        }
    };

    const handleAddSavings = async () => {
        if (!savingsAmount || !goal) return;
        try {
            await addSavings(goal.id!, parseFloat(savingsAmount));
            setIsAddingSavings(false);
            setSavingsAmount('');
            fetchDashboardData(user.id);
        } catch (error) {
            alert('Failed to add savings (Check Balance)');
        }
    };

    const handleCreateRecurring = async () => {
        if (!newRecurring.name || !newRecurring.amount || !newRecurring.category) {
            alert("Please fill all fields for recurring expense");
            return;
        }
        try {
            await createRecurringExpense(user.id, {
                name: newRecurring.name,
                amount: parseFloat(newRecurring.amount),
                category: newRecurring.category,
                recurrenceType: 'MONTHLY'
            });
            setIsAddingRecurring(false);
            setNewRecurring({ name: '', amount: '', category: '' });
            fetchDashboardData(user.id);
        } catch (error) {
            alert('Failed to create recurring expense');
        }
    };

    const handlePayRecurring = async (id: number) => {
        try {
            await payRecurringExpense(id);
            alert('Expense paid successfully!');
            fetchDashboardData(user.id);
        } catch (error) {
            alert('Failed to pay expense');
        }
    };

    const handleLoadDefaults = async () => {
        const defaults = [
            { name: 'House Rent', amount: 5000, category: 'Housing' },
            { name: 'Electricity Bill', amount: 1000, category: 'Utilities' },
            { name: 'Mess Charges', amount: 3000, category: 'Food' },
            { name: 'Internet Bill', amount: 500, category: 'Utilities' }
        ];

        try {
            // Create all defaults in parallel
            await Promise.all(defaults.map(def =>
                createRecurringExpense(user.id, { ...def, recurrenceType: 'MONTHLY' })
            ));
            alert('Default expenses loaded!');
            fetchDashboardData(user.id);
        } catch (error) {
            alert('Failed to load defaults');
        }
    };

    const processGoalInput = () => {
        if (!newGoal.name || !newGoal.targetAmount) {
            alert("Please fill all fields");
            return false;
        }
        return true;
    };


    if (loading) {
        return <div className="p-10 text-center text-gray-500">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-8">

            {/* Header / Welcome */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
                    <p className="text-gray-500 text-sm">Welcome back, {user?.name || 'User'}! Here's your financial summary.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
                        <Calendar className="w-4 h-4" />
                        Last 30 Days
                    </button>
                    <Link href="/dashboard/add" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-md shadow-indigo-200 transition-all hover:translate-y-[-1px]">
                        <Plus className="w-4 h-4" />
                        Add Transaction
                    </Link>
                </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                            <IndianRupee className="w-5 h-5" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            <ArrowUpRight className="w-3 h-3" /> Income
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Income</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">₹{summary?.totalIncome?.toLocaleString() || '0'}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
                            <TrendingDown className="w-5 h-5" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">
                            <ArrowDownRight className="w-3 h-3" /> Expense
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Expenses</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">₹{summary?.totalExpense?.toLocaleString() || '0'}</h3>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <Wallet className="w-5 h-5" />
                        </div>
                        <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                            <ArrowUpRight className="w-3 h-3" /> Net
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Net Balance</p>
                        <h3 className={`text-2xl font-bold mt-1 ${summary?.balance && summary.balance < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                            ₹{summary?.balance?.toLocaleString() || '0'}
                        </h3>
                    </div>
                </div>
            </div>

            {/* Recent Transactions & Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Recent Activity */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
                        <Link href="/dashboard/transactions" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {recentTransactions.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">No recent transactions.</p>
                        ) : (
                            recentTransactions.map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                            {item.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm">{item.description || item.category}</p>
                                            <p className="text-xs text-gray-500">{new Date(item.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-sm font-bold ${item.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                                            {item.type === 'income' ? '+' : '-'}₹{Number(item.amount).toLocaleString()}
                                        </p>
                                        <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600 font-medium capitalize">{item.type}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Savings Goal */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Savings Goal</h3>

                    {goal ? (
                        <div className="flex flex-col items-center text-center">
                            {/* Circular Progress */}
                            <div className="relative w-40 h-40 mb-4">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r="70"
                                        stroke="currentColor"
                                        strokeWidth="10"
                                        fill="transparent"
                                        className="text-gray-100"
                                    />
                                    <circle
                                        cx="80"
                                        cy="80"
                                        r="70"
                                        stroke="currentColor"
                                        strokeWidth="10"
                                        fill="transparent"
                                        strokeDasharray={440}
                                        strokeDashoffset={440 - (440 * (Math.min(goal.currentAmount / goal.targetAmount, 1)))}
                                        className="text-indigo-600 transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                                    <h4 className="text-2xl font-bold text-gray-900">
                                        {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                                    </h4>
                                    <p className="text-xs text-gray-500">Completed</p>
                                </div>
                            </div>

                            <h4 className="font-bold text-gray-900">{goal.name}</h4>
                            <p className="text-sm text-gray-500 mb-4">
                                ₹{goal.currentAmount.toLocaleString()} / ₹{goal.targetAmount.toLocaleString()}
                            </p>

                            {!isAddingSavings ? (
                                <button
                                    onClick={() => setIsAddingSavings(true)}
                                    className="w-full max-w-sm py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                                >
                                    Add Savings
                                </button>
                            ) : (
                                <div className="w-full max-w-sm flex gap-2">
                                    <input
                                        type="number"
                                        placeholder="Amount"
                                        className="w-full px-3 py-2 border rounded-lg text-sm"
                                        value={savingsAmount}
                                        onChange={(e) => setSavingsAmount(e.target.value)}
                                    />
                                    <button
                                        onClick={handleAddSavings}
                                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={() => setIsAddingSavings(false)}
                                        className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                                    >
                                        ✕
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center text-center py-8">
                            {!isCreatingGoal ? (
                                <>
                                    <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                                        <TrendingUp className="w-8 h-8 text-indigo-600" />
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">No Active Goal</h4>
                                    <p className="text-sm text-gray-500 mb-6">Set a savings goal to track your progress.</p>
                                    <button
                                        onClick={() => setIsCreatingGoal(true)}
                                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                                    >
                                        Create Goal
                                    </button>
                                </>
                            ) : (
                                <div className="w-full space-y-3">
                                    <h4 className="font-bold text-gray-900 mb-2">Create New Goal</h4>
                                    <input
                                        type="text"
                                        placeholder="Goal Name (e.g., New Laptop)"
                                        className="w-full px-3 py-2 border rounded-lg text-sm"
                                        value={newGoal.name}
                                        onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                                    />
                                    <input
                                        type="number"
                                        placeholder="Target Amount (₹)"
                                        className="w-full px-3 py-2 border rounded-lg text-sm"
                                        value={newGoal.targetAmount}
                                        onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                                    />
                                    <div className="flex gap-2 mt-2">
                                        <button
                                            onClick={handleCreateGoal}
                                            className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
                                        >
                                            Create
                                        </button>
                                        <button
                                            onClick={() => setIsCreatingGoal(false)}
                                            className="py-2 px-4 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Recurring Expenses (Fixed Monthly) */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mt-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900">Fixed Expenses (Monthly)</h3>
                    <button
                        onClick={() => setIsAddingRecurring(true)}
                        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                    >
                        <Plus className="w-4 h-4" /> Add New
                    </button>
                </div>

                {isAddingRecurring && (
                    <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <h4 className="font-bold text-gray-900 mb-3 text-sm">Add Fixed Expense</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <input
                                type="text"
                                placeholder="Name (e.g., Rent, Mess)"
                                className="px-3 py-2 border rounded-lg text-sm"
                                value={newRecurring.name}
                                onChange={(e) => setNewRecurring({ ...newRecurring, name: e.target.value })}
                            />
                            <input
                                type="number"
                                placeholder="Amount (₹)"
                                className="px-3 py-2 border rounded-lg text-sm"
                                value={newRecurring.amount}
                                onChange={(e) => setNewRecurring({ ...newRecurring, amount: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Category"
                                className="px-3 py-2 border rounded-lg text-sm"
                                value={newRecurring.category}
                                onChange={(e) => setNewRecurring({ ...newRecurring, category: e.target.value })}
                            />
                        </div>
                        <div className="flex gap-2 mt-3 justify-end">
                            <button
                                onClick={() => setIsAddingRecurring(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleCreateRecurring}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
                            >
                                Save Template
                            </button>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recurringExpenses.map((expense) => (
                        <div key={expense.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h4 className="font-bold text-gray-900">{expense.name}</h4>
                                    <span className="text-xs text-gray-500 uppercase tracking-wide">{expense.category}</span>
                                </div>
                                <span className="font-bold text-gray-900">₹{expense.amount.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-4">Monthly</p>
                            <button
                                onClick={() => handlePayRecurring(expense.id!)}
                                className="w-full py-2 bg-white border border-indigo-600 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2"
                            >
                                <DollarSign className="w-4 h-4" /> Pay Now
                            </button>
                        </div>
                    ))}
                    {!isAddingRecurring && recurringExpenses.length === 0 && (
                        <div className="col-span-full text-center py-8 text-gray-500 text-sm flex flex-col items-center">
                            <p className="mb-4">No fixed expenses added yet.</p>
                            <button
                                onClick={handleLoadDefaults}
                                className="px-4 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors font-medium"
                            >
                                Load Default Bills (Rent, Mess, etc.)
                            </button>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};

export default DashboardPage;
