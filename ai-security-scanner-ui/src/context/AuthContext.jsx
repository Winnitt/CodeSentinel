import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {

        const token = localStorage.getItem("token");

        const username = localStorage.getItem("username");

        const role = localStorage.getItem("role");

        if (!token) return null;

        return {
            token,
            username,
            role
        };

    });

    const login = (data) => {

        localStorage.setItem(
            "token",
            data.access_token
        );

        localStorage.setItem(
            "username",
            data.username
        );

        localStorage.setItem(
            "role",
            data.role
        );

        setUser({

            token: data.access_token,

            username: data.username,

            role: data.role

        });

    };

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("username");

        localStorage.removeItem("role");

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{

                user,

                login,

                logout,

                isAuthenticated: !!user

            }}

        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => useContext(AuthContext);