function ActivityTable({ scans }) {

    const getRiskStyle = (risk) => {

        switch (risk?.toUpperCase()) {

            case "HIGH":
                return {
                    backgroundColor: "#fee2e2",
                    color: "#dc2626",
                };

            case "MEDIUM":
                return {
                    backgroundColor: "#fef3c7",
                    color: "#d97706",
                };

            default:
                return {
                    backgroundColor: "#dcfce7",
                    color: "#16a34a",
                };
        }
    };

    return (

        <div
            style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "20px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
                overflowX: "auto",
                marginTop: "20px"
            }}
        >

            <h3
                style={{
                    marginBottom: "20px",
                    color: "#1e293b",
                    fontWeight: "600"
                }}
            >
                Scan Activity
            </h3>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "15px"
                }}
            >

                <thead>

                    <tr
                        style={{
                            background: "#2563eb",
                            color: "#fff"
                        }}
                    >

                        <th style={thStyle}>User</th>

                        <th style={thStyle}>Filename</th>

                        <th style={thStyle}>Risk</th>

                        <th style={thStyle}>Date</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        scans.length > 0 ? (

                            scans.map((scan) => (

                                <tr
                                    key={scan.id}
                                    style={{
                                        borderBottom: "1px solid #e5e7eb",
                                        transition: "0.3s"
                                    }}
                                    onMouseEnter={(e) =>
                                        e.currentTarget.style.background = "#f8fafc"
                                    }
                                    onMouseLeave={(e) =>
                                        e.currentTarget.style.background = "#fff"
                                    }
                                >

                                    <td style={tdStyle}>
                                        {scan.username}
                                    </td>

                                    <td style={tdStyle}>
                                        {scan.filename}
                                    </td>

                                    <td style={tdStyle}>

                                        <span
                                            style={{
                                                ...getRiskStyle(scan.risk_level),
                                                padding: "6px 12px",
                                                borderRadius: "20px",
                                                fontWeight: "600",
                                                fontSize: "13px"
                                            }}
                                        >
                                            {scan.risk_level}
                                        </span>

                                    </td>

                                    <td style={tdStyle}>
                                        {new Date(scan.scan_date).toLocaleString()}
                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="4"
                                    style={{
                                        textAlign: "center",
                                        padding: "30px",
                                        color: "#64748b"
                                    }}
                                >
                                    No Scan Activity Found
                                </td>

                            </tr>

                        )

                    }

                </tbody>

            </table>

        </div>

    );

}

const thStyle = {
    padding: "15px",
    textAlign: "left",
    fontWeight: "600"
};

const tdStyle = {
    padding: "15px",
    color: "#334155"
};

export default ActivityTable;