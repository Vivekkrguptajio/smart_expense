const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/dashboard`;

export const getDashboardSummary = async (userId: number) => {
    try {
        const response = await fetch(`${API_URL}/summary/${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch dashboard summary");
        }
        return response.json();
    } catch (error) {
        console.error("Get Dashboard Summary Error:", error);
        throw error;
    }
};
