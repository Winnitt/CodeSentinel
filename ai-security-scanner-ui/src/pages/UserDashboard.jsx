import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import ScanTable from "../components/ScanTable";

import "./Dashboard.css";
<div
    style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
        gap: "18px",
        marginBottom: "30px"
    }}
></div>
function UserDashboard() {

    const [history, setHistory] = useState([]);

    const [stats, setStats] = useState({
        total:0,
        high:0,
        medium:0,
        low:0
    });

    const username = localStorage.getItem("username");

    useEffect(() => {

        loadHistory();

    }, []);

    const loadHistory = async () => {

        const token = localStorage.getItem("token");

        const response = await axios.get(

            "http://localhost:8000/history",

            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }

        );

        setHistory(response.data);

        let high=0;
        let medium=0;
        let low=0;

        response.data.forEach(scan=>{

            if(scan.risk_level==="HIGH") high++;
            else if(scan.risk_level==="MEDIUM") medium++;
            else low++;

        });

        setStats({

            total:response.data.length,

            high,

            medium,

            low

        });

    };

    return(

        <div className="layout">

            <Sidebar role="user"/>

            <div className="main">

                <Navbar

                    user={{username}}

                    onLogout={()=>{

                        localStorage.clear();

                        window.location="/";

                    }}

                />

                <div className="cards">

                    <StatCard title="Total Scans" value={stats.total}/>

                    <StatCard title="High Risk" value={stats.high}/>

                    <StatCard title="Medium Risk" value={stats.medium}/>

                    <StatCard title="Low Risk" value={stats.low}/>

                </div>

                <h2>Recent Scans</h2>

                <ScanTable scans={history}/>

            </div>

        </div>

    );

}

export default UserDashboard;