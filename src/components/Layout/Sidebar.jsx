// src/components/Layout/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    FaBars,
    FaTiзцвmes,
    FaHome,
    FaDumbbell,
    FaCalendar,
    FaUser,
    FaMedal,
} from "react-icons/fa";

export default function Sidebar({ collapsed, onToggle, onLogout }) {

    const [user, setUser] = useState({});

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        setUser(stored);
    }, []);

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            <button className="sidebar-toggle" onClick={onToggle}>
                {collapsed ? <FaBars /> : <FaTimes />}
            </button>

            {/* АВАТАР */}
            <div className="sidebar-avatar-wrapper">
                <img
                    src={user.photo || "/default-avatar.png"}
                    alt="avatar"
                    className="sidebar-avatar"
                />
            </div>

            <h2 className="sidebar-logo">
                <span>FitTogether</span>
            </h2>

            <nav className="sidebar-menu">
                <NavLink to="/home" className="sidebar-link">
                    <FaHome />
                    <span>Головна</span>
                </NavLink>

                <NavLink to="/workouts" className="sidebar-link">
                    <FaDumbbell />
                    <span>Тренування</span>
                </NavLink>

                <NavLink to="/plan" className="sidebar-link">
                    <FaCalendar />
                    <span>Мій план</span>
                </NavLink>

                <NavLink to="/profile" className="sidebar-link">
                    <FaUser />
                    <span>Профіль</span>
                </NavLink>

                <NavLink to="/achievements" className="sidebar-link">
                    <FaMedal />
                    <span>Досягнення</span>
                </NavLink>
            </nav>

            <button className="sidebar-logout" onClick={onLogout}>
                Вийти
            </button>
        </aside>
    );
}
