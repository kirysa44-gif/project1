// src/components/Layout/DashboardLayout.jsx
import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import "../../styles/sidebar.css";

export default function DashboardLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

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
            <Sidebar
                collapsed={collapsed}
                onToggle={() => setCollapsed((c) => !c)}
                onLogout={handleLogout}
            />

            <main className="dashboard-main">
                <Outlet />
            </main>
        </div>
    );
}
