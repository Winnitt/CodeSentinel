import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import UserTable from "../components/UserTable";
import ActivityTable from "../components/ActivityTable";

function AdminDashboard() {

    const [users, setUsers] = useState([]);
    const [activities, setActivities] = useState([]);

    const [stats, setStats] = useState({
        users: 0,
        scans: 0,
        high: 0,
        medium: 0,
        low: 0
    });

    const username = localStorage.getItem("username");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            const token = localStorage.getItem("token");

            const userResponse = await axios.get(
                "http://localhost:8000/admin/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const activityResponse = await axios.get(
                "http://localhost:8000/admin/scans",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(userResponse.data);
            setActivities(activityResponse.data);

            let high = 0;
            let medium = 0;
            let low = 0;

            activityResponse.data.forEach((scan) => {

                if (scan.risk_level === "HIGH")
                    high++;
                else if (scan.risk_level === "MEDIUM")
                    medium++;
                else
                    low++;

            });

            setStats({
                users: userResponse.data.length,
                scans: activityResponse.data.length,
                high,
                medium,
                low
            });

        }
        catch (err) {

            console.log(err);

        }

    };

    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background: "#F4F7FC"
            }}
        >

            <Sidebar role="admin" />

            <div
                style={{
                    flex: 1,
                    padding: "35px",
                    overflowX: "hidden"
                }}
            >

                <Navbar
                    user={{ username }}
                    onLogout={() => {
                        localStorage.clear();
                        window.location = "/";
                    }}
                />

                {/* Welcome */}

                <div
                    style={{
                        marginTop: "35px",
                        marginBottom: "30px"
                    }}
                >

                    <h1
                        style={{
                            margin: 0,
                            color: "#1E293B",
                            fontSize: "30px",
                            fontWeight: "700"
                        }}
                    >
                        Admin Dashboard
                    </h1>

                    <p
                        style={{
                            marginTop: "8px",
                            color: "#64748B"
                        }}
                    >
                        Monitor users, scan history and overall security statistics.
                    </p>

                </div>

                {/* Statistics */}

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
                        gap: "18px",
                        marginBottom: "35px"
                    }}
                >

                    <StatCard
                        title="Users"
                        value={stats.users}
                    />

                    <StatCard
                        title="Total Scans"
                        value={stats.scans}
                    />

                    <StatCard
                        title="High Risk"
                        value={stats.high}
                    />

                    <StatCard
                        title="Medium Risk"
                        value={stats.medium}
                    />

                    <StatCard
                        title="Low Risk"
                        value={stats.low}
                    />

                </div>

                {/* Registered Users */}

                <div
                    style={{
                        background: "#fff",
                        borderRadius: "18px",
                        padding: "30px",
                        marginBottom: "35px",
                        boxShadow: "0 8px 25px rgba(0,0,0,.08)"
                    }}
                >

                    <h2
                        style={{
                            marginTop: 0,
                            color: "#1E293B"
                        }}
                    >
                        Registered Users
                    </h2>

                    <p
                        style={{
                            color: "#64748B",
                            marginBottom: "20px"
                        }}
                    >
                        Manage all registered users in the system.
                    </p>

                    <UserTable users={users} />

                </div>

                {/* Scan Activity */}

                <div
                    style={{
                        background: "#fff",
                        borderRadius: "18px",
                        padding: "30px",
                        boxShadow: "0 8px 25px rgba(0,0,0,.08)"
                    }}
                >

                    <h2
                        style={{
                            marginTop: 0,
                            color: "#1E293B"
                        }}
                    >
                        Scan Activity
                    </h2>

                    <p
                        style={{
                            color: "#64748B",
                            marginBottom: "20px"
                        }}
                    >
                        Recent scans performed by all users.
                    </p>

                    <ActivityTable scans={activities} />

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;