function UserTable({ users }) {

    const getRoleStyle = (role) => {

        if (role === "ADMIN") {

            return {

                background: "#FEE2E2",

                color: "#DC2626"

            };

        }

        return {

            background: "#DCFCE7",

            color: "#15803D"

        };

    };

    return (

        <div

            style={{

                background: "#fff",

                borderRadius: "18px",

                padding: "20px",

                boxShadow: "0 8px 24px rgba(0,0,0,0.08)",

                overflowX: "auto",

                marginTop: "20px"

            }}

        >

            <table

                style={{

                    width: "100%",

                    borderCollapse: "collapse"

                }}

            >

                <thead>

                    <tr

                        style={{

                            background: "#F8FAFC",

                            borderBottom: "2px solid #E5E7EB"

                        }}

                    >

                        <th style={headerStyle}>ID</th>

                        <th style={headerStyle}>User</th>

                        <th style={headerStyle}>Email</th>

                        <th style={headerStyle}>Role</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        users.map((user) => (

                            <tr

                                key={user.id}

                                style={{

                                    borderBottom: "1px solid #F1F5F9",

                                    transition: "0.3s"

                                }}

                                onMouseEnter={(e) => {

                                    e.currentTarget.style.background = "#F9FAFB";

                                }}

                                onMouseLeave={(e) => {

                                    e.currentTarget.style.background = "white";

                                }}

                            >

                                <td style={cellStyle}>

                                    #{user.id}

                                </td>

                                <td style={cellStyle}>

                                    <div

                                        style={{

                                            display: "flex",

                                            alignItems: "center",

                                            gap: "12px"

                                        }}

                                    >

                                        <div

                                            style={{

                                                width: "40px",

                                                height: "40px",

                                                borderRadius: "50%",

                                                background: "#2563EB",

                                                color: "#fff",

                                                display: "flex",

                                                alignItems: "center",

                                                justifyContent: "center",

                                                fontWeight: "bold",

                                                fontSize: "15px"

                                            }}

                                        >

                                            {user.username.charAt(0).toUpperCase()}

                                        </div>

                                        <span

                                            style={{

                                                fontWeight: "600"

                                            }}

                                        >

                                            {user.username}

                                        </span>

                                    </div>

                                </td>

                                <td style={cellStyle}>

                                    {user.email}

                                </td>

                                <td style={cellStyle}>

                                    <span

                                        style={{

                                            padding: "7px 14px",

                                            borderRadius: "20px",

                                            fontSize: "13px",

                                            fontWeight: "600",

                                            ...getRoleStyle(user.role)

                                        }}

                                    >

                                        {user.role}

                                    </span>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

const headerStyle = {

    padding: "15px",

    textAlign: "left",

    color: "#475569",

    fontSize: "15px",

    fontWeight: "700"

};

const cellStyle = {

    padding: "18px 15px",

    color: "#1E293B",

    fontSize: "15px"

};

export default UserTable;