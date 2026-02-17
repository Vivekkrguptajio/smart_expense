"use client";

import React, { useEffect, useState } from 'react';
import ExpenseForm from '@/app/components/expense/ExpenseForm';
import ExpenseList from '@/app/components/expense/ExpenseList';
import { getExpenses, deleteExpense } from '@/services/expenseService';
import { Expense } from '@/types/expense';
import { toast } from 'react-hot-toast';

export default function ExpensePage() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [userId, setUserId] = useState<number | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUserId(user.id);
            fetchExpenses(user.id);
        }
    }, []);

    const fetchExpenses = async (id: number) => {
        try {
            const data = await getExpenses(id);
            setExpenses(data);
        } catch (error) {
            toast.error('Failed to load expenses');
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this expense?')) {
            try {
                await deleteExpense(id);
                toast.success('Expense deleted');
                if (userId) fetchExpenses(userId);
            } catch (error) {
                toast.error('Failed to delete expense');
            }
        }
    };

    if (!userId) {
        return <div className="p-10 text-center">Loading user data...</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Expense Management</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <ExpenseForm userId={userId} onExpenseAdded={() => fetchExpenses(userId)} />
                </div>
                <div className="lg:col-span-2">
                    <ExpenseList expenses={expenses} onDelete={handleDelete} />
                </div>
            </div>
        </div>
    );
}
