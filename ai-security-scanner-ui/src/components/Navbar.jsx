function Navbar({ user, onLogout }) {

    return (

        <nav
            style={{
                height: "75px",
                background: "#111827",
                color: "white",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 35px",
                borderRadius: "12px",
                marginBottom: "30px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
            }}
        >

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px"
                }}
            >

                <div
                    style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "linear-gradient(135deg,#2563eb,#4f46e5)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "white",
                        fontSize: "20px",
                        fontWeight: "bold"
                    }}
                >
                    🛡️
                </div>

                <div>

                    <h2
                        style={{
                            margin: 0,
                            fontSize: "24px",
                            fontWeight: "700"
                        }}
                    >
                        CodeSentinel
                    </h2>

                    <p
                        style={{
                            margin: 0,
                            color: "#9CA3AF",
                            fontSize: "13px"
                        }}
                    >
                        Static Code Analysis Dashboard
                    </p>

                </div>

            </div>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px"
                }}
            >

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        background: "#1F2937",
                        padding: "8px 16px",
                        borderRadius: "30px"
                    }}
                >

                    <div
                        style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "50%",
                            background: "#2563EB",
                            color: "white",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontWeight: "bold",
                            fontSize: "16px"
                        }}
                    >
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>

                    <div>

                        <div
                            style={{
                                fontSize: "12px",
                                color: "#9CA3AF"
                            }}
                        >
                            Logged in as
                        </div>

                        <div
                            style={{
                                fontWeight: "600",
                                fontSize: "15px"
                            }}
                        >
                            {user?.username}
                        </div>

                    </div>

                </div>

                <button
                    onClick={onLogout}
                    style={{
                        background: "#DC2626",
                        color: "white",
                        border: "none",
                        padding: "12px 22px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "15px",
                        transition: "0.3s"
                    }}
                    onMouseOver={(e) => {
                        e.target.style.background = "#B91C1C";
                    }}
                    onMouseOut={(e) => {
                        e.target.style.background = "#DC2626";
                    }}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;