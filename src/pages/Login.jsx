import React, { useState } from "react";
import shopeaseLogo from "../img/logo_shopease.png"
import { FaLock, FaUser } from "react-icons/fa";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "user" && password === "user123"){
            navigate('/dashboard');
        }else {
            setError("Wrong username or password!");
        }
    }

    return (
        <div className="login-container">
            <h1>Login</h1>
            <img src={shopeaseLogo} alt="ShopEase logo" className="logo"/>
            <form onSubmit={handleLogin}>
                <div className="input-box">
                    <FaUser className="icon"/>
                    <input type="text" placeholder="Type your username" value={username} onChange={(e) => setUsername(e.target.value)}/>
                </div>
                
                <div className="input-box">
                    <FaLock className="icon"/>
                    <input type="password" placeholder="Type your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>

                {error && <p className="error-message">{error}</p>}
                <button type="submit">LOGIN</button>
            </form>
            
        </div>
    );
}

export default Login;