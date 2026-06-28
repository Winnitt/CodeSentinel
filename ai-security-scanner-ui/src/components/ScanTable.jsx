function ScanTable({ scans }) {

    const getRiskColor = (risk) => {

        switch (risk) {

            case "HIGH":
                return "#EF4444";

            case "MEDIUM":
                return "#F59E0B";

            default:
                return "#10B981";
        }
    };

    return (

        <div
            style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "20px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                marginTop: "25px",
                overflowX: "auto"
            }}
        >

            <h2
                style={{
                    marginBottom: "20px",
                    color: "#111827",
                    fontSize: "24px"
                }}
            >
                Scan History
            </h2>

            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse"
                }}
            >

                <thead>

                    <tr
                        style={{
                            background: "#F3F4F6"
                        }}
                    >

                        <th style={headerStyle}>Filename</th>

                        <th style={headerStyle}>Risk Score</th>

                        <th style={headerStyle}>Risk Level</th>

                        <th style={headerStyle}>Scan Date</th>

                        <th style={headerStyle}>Report</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        scans.length === 0 ?

                        (

                            <tr>

                                <td
                                    colSpan="5"
                                    style={{
                                        textAlign: "center",
                                        padding: "40px",
                                        color: "#6B7280",
                                        fontSize: "18px"
                                    }}
                                >
                                    No Scan History Available
                                </td>

                            </tr>

                        )

                        :

                        scans.map((scan) => (

                            <tr
                                key={scan.id}
                                style={{
                                    borderBottom: "1px solid #E5E7EB",
                                    transition: "0.3s"
                                }}
                                onMouseEnter={(e) => {

                                    e.currentTarget.style.background =
                                        "#F9FAFB";

                                }}
                                onMouseLeave={(e) => {

                                    e.currentTarget.style.background =
                                        "white";

                                }}
                            >

                                <td style={cellStyle}>
                                    📄 {scan.filename}
                                </td>

                                <td style={cellStyle}>
                                    <b>{scan.risk_score}</b>
                                </td>

                                <td style={cellStyle}>

                                    <span
                                        style={{
                                            background:
                                                getRiskColor(scan.risk_level),

                                            color: "white",

                                            padding: "6px 14px",

                                            borderRadius: "20px",

                                            fontWeight: "600",

                                            fontSize: "13px"
                                        }}
                                    >

                                        {scan.risk_level}

                                    </span>

                                </td>

                                <td style={cellStyle}>
                                    {new Date(
                                        scan.scan_date
                                    ).toLocaleString()}
                                </td>

                                <td style={cellStyle}>

                                    <a
                                        href={`http://localhost:8000/report/${scan.filename.replace(".py", "")}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            background: "#2563EB",
                                            color: "white",
                                            textDecoration: "none",
                                            padding: "8px 18px",
                                            borderRadius: "8px",
                                            fontWeight: "600",
                                            display: "inline-block"
                                        }}
                                    >
                                        ⬇ Download
                                    </a>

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

    padding: "16px",

    textAlign: "left",

    color: "#374151",

    fontWeight: "700",

    fontSize: "15px"

};

const cellStyle = {

    padding: "16px",

    color: "#374151",

    fontSize: "15px"

};

export default ScanTable;