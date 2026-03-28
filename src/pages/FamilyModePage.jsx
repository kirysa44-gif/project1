// src/pages/FamilyModePage.jsx
import React from "react";
import FamilyGroup from "../components/Gamification/FamilyGroup";
import "../styles/gamification.css";

export default function FamilyModePage() {
    return (
        <main className="gamification-page">
            <div className="gamification-page-header">
                <h1 className="gamification-page-title">Сімейний / Командний режим</h1>
                <p className="gamification-page-subtitle">
                    Створюйте групи та змагайтеся разом
                </p>
            </div>
            <FamilyGroup />
        </main>
    );
}

