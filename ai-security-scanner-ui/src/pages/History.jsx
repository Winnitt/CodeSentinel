import {useEffect,useState} from "react";

import axios from "axios";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import ScanTable from "../components/ScanTable";

function History(){

    const [history,setHistory]=useState([]);

    const username=localStorage.getItem("username");

    useEffect(()=>{

        loadHistory();

    },[]);

    const loadHistory=async()=>{

        const token=localStorage.getItem("token");

        const response=await axios.get(

            "http://localhost:8000/history",

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        setHistory(response.data);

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

                <h2>Scan History</h2>

                <ScanTable scans={history}/>

            </div>

        </div>

    );

}

export default History;