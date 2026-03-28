// src/pages/GamificationFamilyPage.jsx
import React from "react";
import FamilyGroup from "../components/Gamification/FamilyGroup";
import "../styles/gamification.css";

export default function GamificationFamilyPage() {
    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Сімейний / Командний режим</h1>
                <p className="progress-page-subtitle">
                    Створюйте групи та змагайтесь разом
                </p>
            </div>
            <FamilyGroup />
        </main>
    );
}

