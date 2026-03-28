// src/pages/AvatarXpPage.jsx
import React from "react";
import XpProgress from "../components/Gamification/XpProgress";
import AvatarView from "../components/Gamification/AvatarView";
import "../styles/gamification.css";

export default function AvatarXpPage() {
    return (
        <main className="gamification-page">
            <div className="gamification-page-header">
                <h1 className="gamification-page-title">Аватар і XP</h1>
                <p className="gamification-page-subtitle">
                    Відстежуйте свій прогрес та розблоковуйте нові аватари
                </p>
            </div>

            <XpProgress />
            <AvatarView />
        </main>
    );
}

