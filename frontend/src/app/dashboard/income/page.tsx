"use client";

import React, { useEffect, useState } from 'react';
import IncomeForm from '@/app/components/income/IncomeForm';
import IncomeList from '@/app/components/income/IncomeList';
import { getIncomes, deleteIncome } from '@/services/incomeService';
import { Income } from '@/types/income';
import { toast } from 'react-hot-toast';

export default function IncomePage() {
    const [incomes, setIncomes] = useState<Income[]>([]);
    const [userId, setUserId] = useState<number | null>(null);

    useEffect(() => {
        // Fetch user from localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUserId(user.id);
            fetchIncomes(user.id);
        }
    }, []);

    const fetchIncomes = async (id: number) => {
        try {
            const data = await getIncomes(id);
            setIncomes(data);
        } catch (error) {
            toast.error('Failed to load incomes');
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure you want to delete this income?')) {
            try {
                await deleteIncome(id);
                toast.success('Income deleted');
                if (userId) fetchIncomes(userId);
            } catch (error) {
                toast.error('Failed to delete income');
            }
        }
    };

    if (!userId) {
        return <div className="p-10 text-center">Loading user data...</div>;
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Income Management</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <IncomeForm userId={userId} onIncomeAdded={() => fetchIncomes(userId)} />
                </div>
                <div className="lg:col-span-2">
                    <IncomeList incomes={incomes} onDelete={handleDelete} />
                </div>
            </div>
        </div>
    );
}
