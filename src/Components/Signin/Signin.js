import { useState } from "react";
import "./Signin.css"
import { useNavigate } from 'react-router-dom';

function Signin(){
    const navigate = useNavigate();

    const[Username,setUsername] = useState("");
    const[Password,setPassword] = useState("");

    const handleSignin = () => {
        let storedUsername = sessionStorage.getItem("Username");
        let storedPassword = sessionStorage.getItem("Password");
        if(Username === storedUsername && Password === storedPassword){
            sessionStorage.setItem("LoginStatus",true);
            // alert("Login Successfully");
            navigate("/");
            console.log(Username);
            
        
            }
        else{
            alert("Invalid User");
        }
    }
    return (
        <>
        <div className ="vish">
            <div className="box">
                <h3 className="h3">LOGIN</h3>
                <p>Create a New Account</p>
                <div className="form">
                <label>Username:</label> <br></br> <br></br>
                <input type="name" id="name" placeholder="Enter your Username,mobile number" onChange={(e) => {setUsername(e.target.value)}} value={Username}></input> <br></br> <br></br>
                <label>Password:</label> <br></br> <br></br>
                <input type="name" id="password" placeholder="Enter your Password" onChange={(e) => {setPassword(e.target.value)}} value={Password}></input>
            </div>
            <div className="box1">
                <h4>Forgot Password?</h4>
            </div>
            <div className="login">
                <h4 onClick={handleSignin}>Login</h4>
            </div>
        </div>
        </div>
        </>
    )
}

export default Signin;