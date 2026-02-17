const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/budgets`;

export const getBudgetOverview = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/overview/${userId}`);
        if (!response.ok) throw new Error("Failed to fetch budget overview");
        return response.json();
    } catch (error) {
        console.error("Get Budget Overview Error:", error);
        throw error;
    }
};

export const setBudget = async (userId: number, category: string, amount: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, amount })
        });
        if (!response.ok) throw new Error("Failed to set budget");
        return response.json();
    } catch (error) {
        console.error("Set Budget Error:", error);
        throw error;
    }
};
