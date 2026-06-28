import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

function Profile(){

    const username = localStorage.getItem("username");

    const role = localStorage.getItem("role");

    return(

        <div className="layout">

            <Sidebar role={role}/>

            <div className="main">

                <Navbar

                    user={{username}}

                    onLogout={()=>{

                        localStorage.clear();

                        window.location="/";

                    }}

                />

                <h2>Profile</h2>

                <div

                    style={{

                        background:"white",

                        padding:"30px",

                        borderRadius:"10px",

                        width:"450px",

                        marginTop:"20px"

                    }}

                >

                    <h3>User Details</h3>

                    <hr/>

                    <p>

                        <strong>Username :</strong> {username}

                    </p>

                    <p>

                        <strong>Role :</strong> {role}

                    </p>

                    <p>

                        <strong>Status :</strong> Active

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Profile;