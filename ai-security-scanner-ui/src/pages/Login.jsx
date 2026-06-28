import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [loginType, setLoginType] = useState("USER");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const selectUser = () => {
        setLoginType("USER");
        setUsername("");
        setPassword("");
        setError("");
    };

    const selectAdmin = () => {
        setLoginType("ADMIN");
        setUsername("");
        setPassword("");
        setError("");
    };

    const login = async (e) => {

        e.preventDefault();
        setError("");

        try {

            const response = await axios.post(
                "http://localhost:8000/login",
                {
                    username,
                    password
                }
            );

            localStorage.setItem("token", response.data.access_token);
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("username", response.data.username);

            if (response.data.role === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }

        } catch {

            setError("Invalid username or password");

        }

    };

    const inputStyle = {
        width: "100%",
        padding: "14px 16px",
        marginTop: "8px",
        marginBottom: "20px",
        borderRadius: "10px",
        border: "1px solid #CBD5E1",
        background: "#F8FAFC",
        color: "#111827",          // <-- FIXED
        fontSize: "15px",
        outline: "none",
        boxSizing: "border-box"
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                    "linear-gradient(135deg,#0F172A,#1E40AF,#0F172A)",
                padding: "20px",
                fontFamily: "Segoe UI, sans-serif"
            }}
        >

            <form
                onSubmit={login}
                style={{
                    width: "420px",
                    background: "#ffffff",
                    borderRadius: "18px",
                    padding: "40px",
                    boxShadow: "0 15px 45px rgba(0,0,0,.25)"
                }}
            >

                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "35px"
                    }}
                >

                    <div
                        style={{
                            fontSize: "50px",
                            marginBottom: "10px"
                        }}
                    >
                        🛡️
                    </div>

                    <h1
                        style={{
                            margin: 0,
                            color: "#0F172A",
                            fontSize: "30px",
                            fontWeight: "700"
                        }}
                    >
                        CodeSentinel
                    </h1>

                    <p
                        style={{
                            marginTop: "8px",
                            color: "#64748B"
                        }}
                    >
                        Secure Python Vulnerability Detection
                    </p>

                </div>

                <div
                    style={{
                        display: "flex",
                        marginBottom: "30px",
                        borderRadius: "10px",
                        overflow: "hidden",
                        border: "1px solid #CBD5E1"
                    }}
                >

                    <button
                        type="button"
                        onClick={selectUser}
                        style={{
                            flex: 1,
                            padding: "14px",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: "600",
                            transition: ".3s",
                            background:
                                loginType === "USER"
                                    ? "#2563EB"
                                    : "#fff",
                            color:
                                loginType === "USER"
                                    ? "#fff"
                                    : "#334155"
                        }}
                    >
                         User
                    </button>

                    <button
                        type="button"
                        onClick={selectAdmin}
                        style={{
                            flex: 1,
                            padding: "14px",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: "600",
                            transition: ".3s",
                            background:
                                loginType === "ADMIN"
                                    ? "#2563EB"
                                    : "#fff",
                            color:
                                loginType === "ADMIN"
                                    ? "#fff"
                                    : "#334155"
                        }}
                    >
                         Admin
                    </button>

                </div>

                <label
                    style={{
                        color: "#334155",
                        fontWeight: "600"
                    }}
                >
                    Username
                </label>

                <input
                    type="text"
                    value={username}
                    placeholder="Enter username"
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    style={inputStyle}
                />

                <label
                    style={{
                        color: "#334155",
                        fontWeight: "600"
                    }}
                >
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    placeholder="Enter password"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={inputStyle}
                />

                {
                    error &&
                    <div
                        style={{
                            background: "#FEE2E2",
                            color: "#B91C1C",
                            padding: "12px",
                            borderRadius: "8px",
                            marginBottom: "20px",
                            textAlign: "center",
                            fontWeight: "600"
                        }}
                    >
                        {error}
                    </div>
                }

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "15px",
                        background: "#2563EB",
                        color: "#fff",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "16px"
                    }}
                >
                     Sign In
                </button>

                {
                    loginType === "USER" &&
                    <p
                        style={{
                            textAlign: "center",
                            marginTop: "25px",
                            color: "#64748B"
                        }}
                    >
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            style={{
                                color: "#2563EB",
                                fontWeight: "600",
                                textDecoration: "none"
                            }}
                        >
                            Register
                        </Link>
                    </p>
                }

            </form>

        </div>

    );

}

export default Login;