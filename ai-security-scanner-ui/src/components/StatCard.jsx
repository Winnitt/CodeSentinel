function StatCard({ title, value }) {

    const getCardStyle = () => {

        switch (title) {

            case "Users":
                return {
                    color: "#2563EB",
                    icon: "👥",
                    bg: "#EFF6FF"
                };

            case "Total Scans":
                return {
                    color: "#7C3AED",
                    icon: "",
                    bg: "#F5F3FF"
                };

            case "High Risk":
                return {
                    color: "#DC2626",
                    icon: "",
                    bg: "#FEF2F2"
                };

            case "Medium Risk":
                return {
                    color: "#D97706",
                    icon: "",
                    bg: "#FFFBEB"
                };

            case "Low Risk":
                return {
                    color: "#059669",
                    icon: "",
                    bg: "#ECFDF5"
                };

            default:
                return {
                    color: "#2563EB",
                    icon: "📊",
                    bg: "#F9FAFB"
                };
        }

    };

    const style = getCardStyle();

    return (

        <div
            style={{
                width: "190px",
                height: "50px",
                background: style.bg,
                borderRadius: "14px",
                padding: "16px 18px",
                borderLeft: `5px solid ${style.color}`,
                boxShadow: "0 6px 16px rgba(0,0,0,.08)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all .25s ease",
                cursor: "pointer"
            }}

            onMouseEnter={(e)=>{

                e.currentTarget.style.transform="translateY(-4px)";
                e.currentTarget.style.boxShadow="0 12px 24px rgba(0,0,0,.15)";

            }}

            onMouseLeave={(e)=>{

                e.currentTarget.style.transform="translateY(0)";
                e.currentTarget.style.boxShadow="0 6px 16px rgba(0,0,0,.08)";

            }}
        >

            <div>

                <div
                    style={{
                        fontSize:"13px",
                        fontWeight:"600",
                        color:"#64748B",
                        marginBottom:"8px"
                    }}
                >
                    {title}
                </div>

                <div
                    style={{
                        fontSize:"34px",
                        fontWeight:"700",
                        color:style.color,
                        lineHeight:1
                    }}
                >
                    {value}
                </div>

            </div>

            <div
                style={{
                    fontSize:"34px",
                    opacity:0.9
                }}
            >
                {style.icon}
            </div>

        </div>

    );

}

export default StatCard;