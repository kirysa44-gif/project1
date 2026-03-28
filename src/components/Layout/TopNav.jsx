// src/components/Layout/TopNav.jsx
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBell, FaCog } from "react-icons/fa";
import { getUserXp, calculateLevel } from "../../services/xp";
import "../../styles/topnav.css";

export default function TopNav() {
    const [user, setUser] = useState({});
    const [xpData, setXpData] = useState({ xp: 0, level: 1 });

    useEffect(() => {
        const loadUserData = () => {
            const stored = JSON.parse(localStorage.getItem("userData") || "{}");
            setUser(stored);
            const xp = getUserXp();
            setXpData(xp);
        };
        loadUserData();
        window.addEventListener('storage', loadUserData);
        return () => window.removeEventListener('storage', loadUserData);
    }, []);

    return (
        <nav className="top-nav">
            <div className="top-nav-container">
                <div className="top-nav-logo">
                    <span>FitTogether</span>
                </div>

                <div className="top-nav-right">
                    <div className="top-nav-xp">
                        <span className="top-nav-level">Рівень {xpData.level}</span>
                        <span className="top-nav-xp-amount">{xpData.xp} XP</span>
                    </div>

                    <NavLink to="/progress/notifications" className="top-nav-icon-btn">
                        <FaBell />
                    </NavLink>

                    <NavLink to="/settings" className="top-nav-icon-btn">
                        <FaCog />
                    </NavLink>

                    <div className="top-nav-avatar">
                        <img
                            src={user.photo || "/default-avatar.png"}
                            alt="avatar"
                            className="top-nav-avatar-img"
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
}
