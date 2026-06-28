// import { Navigate } from "react-router-dom";

// function ProtectedRoute({

//     children,

//     adminOnly = false

// }) {

//     const token = localStorage.getItem("token");

//     const role = localStorage.getItem("role");

//     if (!token) {

//         return <Navigate to="/" replace />;

//     }

//     if (adminOnly && role !== "ADMIN") {

//         return <Navigate to="/dashboard" replace />;

//     }

//     return children;

// }

// export default ProtectedRoute;
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

function ProtectedRoute({
    children,
    adminOnly = false
}) {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, []);

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (loading) {
        return (
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#f5f7fb",
                    flexDirection: "column",
                    fontFamily: "Segoe UI"
                }}
            >
                <div
                    style={{
                        width: "55px",
                        height: "55px",
                        border: "6px solid #e5e7eb",
                        borderTop: "6px solid #2563eb",
                        borderRadius: "50%",
                        animation: "spin 1s linear infinite"
                    }}
                />

                <h3
                    style={{
                        marginTop: "20px",
                        color: "#1f2937",
                        fontWeight: "600"
                    }}
                >
                    Verifying Authentication...
                </h3>

                <style>{`
                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    }

    if (!token) {
        return <Navigate to="/" replace />;
    }

    if (adminOnly && role !== "ADMIN") {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;