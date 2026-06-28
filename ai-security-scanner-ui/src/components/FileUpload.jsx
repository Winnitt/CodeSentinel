import { useState } from "react";
import axios from "axios";

function FileUpload() {

    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const uploadFile = async () => {

        if (!file) {
            alert("Select a Python file");
            return;
        }

        setLoading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:8000/scan",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            setResult(response.data);

        }
        catch (err) {

            console.log(err);

            alert(
                err.response?.data?.detail || "Upload Failed"
            );

        }

        setLoading(false);

    };

    const downloadReport = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `http://localhost:8000${result.report_url}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    responseType: "blob"
                }
            );

            const blob = new Blob([response.data]);

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;

            link.download = `${result.filename}_report.pdf`;

            link.click();

            window.URL.revokeObjectURL(url);

        }
        catch {

            alert("Download Failed");

        }

    };

    const riskColor = (risk) => {

        switch (risk) {

            case "HIGH":
                return "#ef4444";

            case "MEDIUM":
                return "#f59e0b";

            default:
                return "#22c55e";

        }

    };

    return (

        <div
            style={{
                maxWidth: "850px",
                margin: "40px auto",
                background: "#fff",
                padding: "35px",
                borderRadius: "18px",
                boxShadow: "0 8px 25px rgba(0,0,0,.08)"
            }}
        >

            <h2
                style={{
                    color: "#1e293b",
                    marginBottom: "10px"
                }}
            >
                Upload Python File
            </h2>

            <p
                style={{
                    color: "#64748b",
                    marginBottom: "25px"
                }}
            >
                Upload your Python source code for AI-powered security analysis.
            </p>

            <label
                style={{
                    display: "block",
                    border: "2px dashed #2563eb",
                    borderRadius: "15px",
                    padding: "40px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: "#f8fbff"
                }}
            >

                <h3 style={{ color: "#2563eb" }}>
                    📂 Click to Select Python File
                </h3>

                <p
                    style={{
                        color: "#64748b"
                    }}
                >
                    Only .py files are supported
                </p>

                <input
                    type="file"
                    accept=".py"
                    hidden
                    onChange={(e) =>
                        setFile(e.target.files[0])
                    }
                />

            </label>

            {

                file && (

                    <div
                        style={{
                            marginTop: "18px",
                            color: "#1e293b",
                            fontWeight: "600"
                        }}
                    >
                        Selected File :
                        {" "}
                        {file.name}
                    </div>

                )

            }

            <button
                onClick={uploadFile}
                disabled={loading}
                style={{
                    marginTop: "25px",
                    width: "100%",
                    padding: "15px",
                    border: "none",
                    borderRadius: "12px",
                    background: "#2563eb",
                    color: "#fff",
                    fontSize: "16px",
                    cursor: "pointer",
                    fontWeight: "600"
                }}
            >

                {

                    loading ?

                        "Scanning..."

                        :

                        "🔍 Scan with AI"

                }

            </button>

            {

                result && (

                    <div
                        style={{
                            marginTop: "35px"
                        }}
                    >

                        <h2
                            style={{
                                color: "#1e293b",
                                marginBottom: "20px"
                            }}
                        >
                            Scan Result
                        </h2>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                                gap: "20px"
                            }}
                        >

                            <div style={cardStyle}>

                                <h4>Risk Score</h4>

                                <h2>{result.risk_score}</h2>

                            </div>

                            <div style={cardStyle}>

                                <h4>Risk Level</h4>

                                <span
                                    style={{
                                        background: riskColor(result.risk_level),
                                        color: "#fff",
                                        padding: "8px 18px",
                                        borderRadius: "20px",
                                        fontWeight: "600"
                                    }}
                                >
                                    {result.risk_level}
                                </span>

                            </div>

                            <div style={cardStyle}>

                                <h4>Total Findings</h4>

                                <h2>{result.total_findings}</h2>

                            </div>

                        </div>

                        <button
                            onClick={downloadReport}
                            style={{
                                marginTop: "30px",
                                background: "#16a34a",
                                color: "#fff",
                                border: "none",
                                padding: "15px 35px",
                                borderRadius: "10px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "15px"
                            }}
                        >

                            📄 Download PDF Report

                        </button>

                    </div>

                )

            }

        </div>

    );

}

const cardStyle = {

    background: "#f8fafc",

    padding: "25px",

    borderRadius: "15px",

    boxShadow: "0 4px 10px rgba(0,0,0,.06)",

    textAlign: "center"

};

export default FileUpload;