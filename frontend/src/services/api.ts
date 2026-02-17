const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth`;

export const signup = async (userData: any) => {
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        return response.json();
    } catch (error) {
        console.error("Signup Error:", error);
        throw error;
    }
};

export const login = async (userData: any) => {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(userData),
        });
        if (!response.ok) {
            throw new Error("Login failed");
        }
        return response.json();
    } catch (error) {
        console.error("Login Error:", error);
        throw error;
    }
};

export const getProfile = async (userId: number) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/profiles/${userId}`);
        if (!response.ok) {
            throw new Error("Failed to fetch profile");
        }
        return response.json();
    } catch (error) {
        console.error("Get Profile Error:", error);
        throw error;
    }
};

export const updateProfile = async (userId: number, profileData: any) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/profiles/${userId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(profileData),
        });
        if (!response.ok) {
            throw new Error("Failed to update profile");
        }
        return response.json();
    } catch (error) {
        console.error("Update Profile Error:", error);
        throw error;
    }
};

export const deleteAccount = async (userId: number) => {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/profiles/${userId}/user`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error("Failed to delete account");
        }
    } catch (error) {
        console.error("Delete Account Error:", error);
        throw error;
    }
};
