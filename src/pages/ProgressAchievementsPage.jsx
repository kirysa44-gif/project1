// src/pages/ProgressAchievementsPage.jsx
import React from "react";
import AchievementsBoard from "../components/Progress/AchievementsBoard";
import "../styles/progress.css";

export default function ProgressAchievementsPage() {
    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Досягнення</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте свої успіхи та мотивуйте себе
                </p>
            </div>
            <AchievementsBoard />
        </main>
    );
}

