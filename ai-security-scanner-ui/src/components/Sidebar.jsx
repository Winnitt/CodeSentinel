import { Link, useLocation } from "react-router-dom";

function Sidebar({ role }) {

    const location = useLocation();

    const menuStyle = (active) => ({
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        marginBottom: "12px",
        borderRadius: "12px",
        textDecoration: "none",
        color: active ? "#fff" : "#D1D5DB",
        background: active
            ? "linear-gradient(135deg,#2563EB,#4F46E5)"
            : "transparent",
        fontWeight: "600",
        fontSize: "16px",
        transition: "0.3s"
    });

    return (
        <div
            style={{
                width: "260px",
                minHeight: "100vh",
                background: "#111827",
                color: "#fff",
                padding: "30px 20px",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                left: 0,
                top: 0
            }}
        >
            <div
                style={{
                    textAlign: "center",
                    marginBottom: "60px"
                }}
            >
                <div style={{ fontSize: "55px" }}></div>

                <h2 style={{ margin: 0 }}>
                    CodeSentinel
                </h2>

                <p
                    style={{
                        color: "#94A3B8",
                        fontSize: "14px"
                    }}
                >
                    Security Dashboard
                </p>
            </div>

            {role === "admin" ? (
                <>
                    <Link
                        to="/admin"
                        style={menuStyle(location.pathname === "/admin")}
                    >
                        📊 Dashboard
                    </Link>

                    {/* Scroll to Users section */}
                    {/* <a
                        href="#users"
                        style={menuStyle(false)}
                    >
                        👥 User Management
                    </a> */}

                    {/* Scroll to Scan History section */}
                    {/* <a
                        href="#history"
                        style={menuStyle(false)}
                    >
                        📄 Scan History
                    </a> */}
                </>
            ) : (
                <>
                    <Link
                        to="/dashboard"
                        style={menuStyle(location.pathname === "/dashboard")}
                    >
                        🏠 Dashboard
                    </Link>

                    <Link
                        to="/upload"
                        style={menuStyle(location.pathname === "/upload")}
                    >
                        📤 Upload File
                    </Link>

                    <Link
                        to="/history"
                        style={menuStyle(location.pathname === "/history")}
                    >
                        📜 Scan History
                    </Link>

                    <Link
                        to="/profile"
                        style={menuStyle(location.pathname === "/profile")}
                    >
                        👤 Profile
                    </Link>
                </>
            )}

            <div
                style={{
                    marginTop: "auto",
                    textAlign: "center",
                    color: "#6B7280",
                    fontSize: "13px"
                }}
            >
                CodeSentinel
            </div>
        </div>
    );
}

export default Sidebar;