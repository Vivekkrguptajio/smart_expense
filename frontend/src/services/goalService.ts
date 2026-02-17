const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/goals`;

export const getGoals = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`);
        if (!response.ok) throw new Error("Failed to fetch goals");
        return response.json();
    } catch (error) {
        console.error("Get Goals Error:", error);
        throw error;
    }
};

export const createGoal = async (userId: number, goal: any) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(goal)
        });
        if (!response.ok) throw new Error("Failed to create goal");
        return response.json();
    } catch (error) {
        console.error("Create Goal Error:", error);
        throw error;
    }
};

export const addSavings = async (goalId: number, amount: number) => {
    try {
        const response = await fetch(`${API_URL}/${goalId}/add`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount })
        });
        if (!response.ok) throw new Error("Failed to add savings");
        return response.json();
    } catch (error) {
        console.error("Add Savings Error:", error);
        throw error;
    }
};
