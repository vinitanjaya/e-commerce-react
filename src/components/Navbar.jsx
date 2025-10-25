import React, { use, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import shopeaseLogo from "../img/logo_shopease.png"
import '../styles/navbar.css';
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    const confirmLogout = () => {
        setShowModal(false);
        navigate("/");
    }

    const cancelLogout = () => {
        setShowModal(false);
    }

    return (
        <nav className="navbar">
            <img src={shopeaseLogo} alt="ShopEase Logo" />
           
           <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes/> : <FaBars/>}
           </div>
           
            <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
                <li><Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link></li>
                <li><Link to="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
           
           {showModal && (
            <div className="logout-modal">
                <div className="logout-modal-content">
                    <p>Are you sure want to logout?</p>
                    <div className="logout-modal-buttons">
                        <button className="confirm" onClick={confirmLogout}>Yes</button>
                        <button className="cancel" onClick={cancelLogout}>Cancel</button>
                    </div>
                </div>
            </div>
           )}
        </nav>
    )
}

export default Navbar;