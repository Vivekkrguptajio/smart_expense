const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/transactions`;

export const getTransactions = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/user/${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch transactions");
        }
        return response.json();
    } catch (error) {
        console.error("Get Transactions Error:", error);
        throw error;
    }
};
