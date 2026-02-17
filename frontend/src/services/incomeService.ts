const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/incomes`;

export const addIncome = async (incomeData: any) => {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(incomeData),
        });
        if (!response.ok) {
            throw new Error("Failed to add income");
        }
        return response.json();
    } catch (error) {
        console.error("Add Income Error:", error);
        throw error;
    }
};

export const getIncomes = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch incomes");
        }
        return response.json();
    } catch (error) {
        console.error("Get Incomes Error:", error);
        throw error;
    }
};

export const deleteIncome = async (incomeId: number) => {
    try {
        const response = await fetch(`${API_URL}/${incomeId}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error("Failed to delete income");
        }
    } catch (error) {
        console.error("Delete Income Error:", error);
        throw error;
    }
};
