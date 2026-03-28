// src/components/Layout/DashboardLayout.jsx
import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import WelcomeModal from "../Gamification/WelcomeModal";
import "../../styles/sidebar.css";
import "../../styles/topnav.css";

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Перевірка чи показували сьогодні
        const today = new Date().toISOString().split('T')[0];
        const lastShown = localStorage.getItem("welcome_modal_last_shown");
        
        if (lastShown !== today) {
            // Невелика затримка для плавного показу
            const timer = setTimeout(() => {
                setShowWelcome(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("userData");
        navigate("/login");
    };

    return (
        <div
            className={`dashboard-shell ${
                collapsed ? "sidebar-collapsed" : "sidebar-open"
            }`}
        >
            <TopNav />
            <Sidebar
                collapsed={collapsed}
                onToggle={() => setCollapsed((c) => !c)}
                onLogout={handleLogout}
            />

            <main className="dashboard-main">
                <Outlet />
            </main>

            {showWelcome && (
                <WelcomeModal onClose={() => setShowWelcome(false)} />
            )}
        </div>
    );
}
