const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/expenses`;

export const addExpense = async (expenseData: any) => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(expenseData),
        });
        if (!response.ok) {
            throw new Error("Failed to add expense");
        }
        return response.json();
    } catch (error) {
        console.error("Add Expense Error:", error);
        throw error;
    }
};

export const getExpenses = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch expenses");
        }
        return response.json();
    } catch (error) {
        console.error("Get Expenses Error:", error);
        throw error;
    }
};

export const deleteExpense = async (expenseId: number) => {
    try {
        const response = await fetch(`${API_URL}/${expenseId}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error("Failed to delete expense");
        }
    } catch (error) {
        console.error("Delete Expense Error:", error);
        throw error;
    }
};
