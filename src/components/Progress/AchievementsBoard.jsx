// src/components/Progress/AchievementsBoard.jsx
import React, { useState, useEffect } from "react";
import { getAllAchievements, checkAchievements } from "../../services/progress";
import AchievementToast from "./AchievementToast";
import "../../styles/progress.css";

export default function AchievementsBoard() {
    const [achievements, setAchievements] = useState([]);
    const [filter, setFilter] = useState("all"); // all, unlocked, in-progress
    const [newAchievement, setNewAchievement] = useState(null);

    useEffect(() => {
        loadAchievements();
        checkNewAchievements();
    }, []);

    const loadAchievements = () => {
        const data = getAllAchievements();
        setAchievements(data);
    };

    const checkNewAchievements = () => {
        const history = JSON.parse(localStorage.getItem("activity_history") || "[]");
        const waterHistory = JSON.parse(localStorage.getItem("water_history") || "[]");
        
        const newOnes = checkAchievements(history, waterHistory);
        if (newOnes.length > 0) {
            setNewAchievement(newOnes[0]);
            setTimeout(() => setNewAchievement(null), 5000);
            loadAchievements();
        }
    };

    const filteredAchievements = achievements.filter(ach => {
        if (filter === "unlocked") return ach.unlocked;
        if (filter === "in-progress") return !ach.unlocked && ach.progress > 0;
        return true;
    });

    return (
        <div className="achievements-board-container">
            <div className="achievements-board-header">
                <h2 className="achievements-board-title">Досягнення</h2>
                <div className="achievements-filters">
                    <button
                        className={`filter-btn ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        Всі
                    </button>
                    <button
                        className={`filter-btn ${filter === "unlocked" ? "active" : ""}`}
                        onClick={() => setFilter("unlocked")}
                    >
                        Досягнуті
                    </button>
                    <button
                        className={`filter-btn ${filter === "in-progress" ? "active" : ""}`}
                        onClick={() => setFilter("in-progress")}
                    >
                        В процесі
                    </button>
                </div>
            </div>

            <div className="achievements-grid">
                {filteredAchievements.map(achievement => (
                    <div
                        key={achievement.id}
                        className={`achievement-card ${achievement.unlocked ? "unlocked" : ""}`}
                    >
                        <div className="achievement-icon">{achievement.icon}</div>
                        <div className="achievement-content">
                            <h3 className="achievement-title">{achievement.title}</h3>
                            <p className="achievement-description">{achievement.description}</p>
                            {!achievement.unlocked && (
                                <div className="achievement-progress">
                                    <div className="achievement-progress-bar">
                                        <div
                                            className="achievement-progress-fill"
                                            style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                                        ></div>
                                    </div>
                                    <span className="achievement-progress-text">
                                        {achievement.progress} / {achievement.target}
                                    </span>
                                </div>
                            )}
                            {achievement.unlocked && (
                                <div className="achievement-badge">✓ Досягнуто</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {newAchievement && (
                <AchievementToast
                    achievement={newAchievement}
                    onClose={() => setNewAchievement(null)}
                />
            )}
        </div>
    );
}

