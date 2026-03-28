// src/pages/ProgressNotificationsPage.jsx
import React from "react";
import NotificationSettings from "../components/Progress/NotificationSettings";
import "../styles/progress.css";

export default function ProgressNotificationsPage() {
    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Нагадування</h1>
                <p className="progress-page-subtitle">
                    Налаштуйте нагадування та мотиваційні фрази
                </p>
            </div>
            <NotificationSettings />
        </main>
    );
}

