import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import FileUpload from "../components/FileUpload";

function Upload(){

    const username=localStorage.getItem("username");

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

                <h2>Upload Python File</h2>

                <FileUpload/>

            </div>

        </div>

    );

}

export default Upload;