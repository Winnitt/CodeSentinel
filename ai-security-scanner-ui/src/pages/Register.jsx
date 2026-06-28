import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import "./Register.css";

function Register() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const register = async (e) => {

        e.preventDefault();

        setMessage("");

        if (password !== confirmPassword) {

            setMessage("Passwords do not match.");

            return;

        }

        try {

            setLoading(true);

            await axios.post(
                "http://localhost:8000/register",
                {
                    username,
                    email,
                    password
                }
            );

            setMessage("Registration successful! Redirecting to login...");

            setTimeout(() => {
                navigate("/");
            }, 1500);

        }
        catch (err) {

            if (err.response?.data?.detail) {

                setMessage(err.response.data.detail);

            } else {

                setMessage("Registration failed.");

            }

        }
        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <form
                className="login-box"
                onSubmit={register}
            >

                <h2>Create User Account</h2>

                <p className="subtitle">
                    Register to start scanning Python files
                </p>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />

                {message && (
                    <p
                        className={
                            message.toLowerCase().includes("successful")
                                ? "success"
                                : "error"
                        }
                    >
                        {message}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p className="login-link">

                    Already have an account?

                    <Link to="/">
                        Login
                    </Link>

                </p>

            </form>

        </div>

    );

}

export default Register;