// src/components/Gamification/LevelBadge.jsx
import React from "react";
import "../../styles/gamification.css";

export default function LevelBadge({ level }) {
    const getTitle = (level) => {
        if (level >= 20) return "Легенда";
        if (level >= 15) return "Майстер";
        if (level >= 10) return "Досвідчений";
        if (level >= 5) return "Активний";
        return "Новачок";
    };

    return (
        <div className="level-badge">
            <span className="level-badge-text">{getTitle(level)}</span>
        </div>
    );
}

