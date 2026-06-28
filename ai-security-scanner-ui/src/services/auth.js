import api from "./api";

export const loginUser = async (username, password) => {

    const response = await api.post("/login", {
        username,
        password
    });

    return response.data;
};

export const registerUser = async (user) => {

    const response = await api.post("/register", user);

    return response.data;
};

export const getCurrentUser = async () => {

    const response = await api.get("/me");

    return response.data;
};