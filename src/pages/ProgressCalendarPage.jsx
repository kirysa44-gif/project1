// src/pages/ProgressCalendarPage.jsx
import React from "react";
import CalendarView from "../components/Progress/CalendarView";
import "../styles/progress.css";

export default function ProgressCalendarPage() {
    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Календар прогресу</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте свою активність та прогрес щодня
                </p>
            </div>
            <CalendarView />
        </main>
    );
}

