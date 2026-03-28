// src/components/Gamification/XpProgress.jsx
import React, { useState, useEffect } from "react";
import { getUserXp, getXpForNextLevel, calculateLevel } from "../../services/xp";
import "../../styles/gamification.css";

export default function XpProgress() {
    const [xpData, setXpData] = useState({
        xp: 0,
        level: 1,
        avatar: "default",
        title: "Новачок"
    });

    useEffect(() => {
        const data = getUserXp();
        setXpData(data);
    }, []);

    const currentLevelXp = xpData.level > 1 ? 
        Array.from({ length: xpData.level - 1 }, (_, i) => (i + 1) * 100).reduce((a, b) => a + b, 0) : 0;
    const xpInCurrentLevel = xpData.xp - currentLevelXp;
    const xpNeededForNext = getXpForNextLevel(xpData.level);
    const progress = (xpInCurrentLevel / xpNeededForNext) * 100;

    return (
        <div className="xp-progress-container">
            <div className="xp-progress-header">
                <div className="xp-level-badge">
                    <span className="xp-level-number">{xpData.level}</span>
                    <span className="xp-level-label">Рівень</span>
                </div>
                <div className="xp-info">
                    <div className="xp-title">{xpData.title}</div>
                    <div className="xp-total">{xpData.xp} XP</div>
                </div>
            </div>

            <div className="xp-progress-bar-container">
                <div className="xp-progress-bar">
                    <div
                        className="xp-progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <div className="xp-progress-text">
                    {xpInCurrentLevel} / {xpNeededForNext} XP до наступного рівня
                </div>
            </div>
        </div>
    );
}
