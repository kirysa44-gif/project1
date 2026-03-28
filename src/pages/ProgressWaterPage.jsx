// src/pages/ProgressWaterPage.jsx
import React from "react";
import WaterTracker from "../components/Progress/WaterTracker";
import "../styles/progress.css";

export default function ProgressWaterPage() {
    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Гідратація</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте споживання води та підтримуйте водний баланс
                </p>
            </div>
            <WaterTracker />
        </main>
    );
}

