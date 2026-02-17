const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/recurring`;

export const getRecurringExpenses = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`);
        if (!response.ok) throw new Error("Failed to fetch recurring expenses");
        return response.json();
    } catch (error) {
        console.error("Get Recurring Expenses Error:", error);
        throw error;
    }
};

export const createRecurringExpense = async (userId: number, expense: any) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(expense)
        });
        if (!response.ok) throw new Error("Failed to create recurring expense");
        return response.json();
    } catch (error) {
        console.error("Create Recurring Expense Error:", error);
        throw error;
    }
};

export const payRecurringExpense = async (id: number) => {
    try {
        const response = await fetch(`${API_URL}/${id}/pay`, {
            method: 'POST'
        });
        if (!response.ok) throw new Error("Failed to pay recurring expense");
        return response.json();
    } catch (error) {
        console.error("Pay Recurring Expense Error:", error);
        throw error;
    }
};
