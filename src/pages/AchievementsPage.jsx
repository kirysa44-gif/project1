// src/pages/AchievementsPage.jsx
import React, { useState, useEffect } from "react";
import Badge from "../components/Achievements/Badge";
import "../styles/achievements.css";

export default function AchievementsPage() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem("userData");
            if (stored) {
                setUser(JSON.parse(stored));
            }
        } catch (e) {
            console.error(e);
        }
    }, []);

    const badges = [
        {
            id: 1,
            title: "Перший крок",
            description: "Зареєструвався та заповнив профіль.",
            icon: "🌱",
            unlocked: true,
        },
        {
            id: 2,
            title: "3 дні підряд",
            description: "Тренувався три дні поспіль.",
            icon: "🔥",
            unlocked: user?.streak >= 3,
        },
        {
            id: 3,
            title: "Перший тиждень",
            description: "Не здався й виконав план за тиждень.",
            icon: "🏅",
            unlocked: user?.points >= 100,
        },
        {
            id: 4,
            title: "Марафонець",
            description: "30 днів безперервних тренувань.",
            icon: "🏃",
            unlocked: user?.streak >= 30,
        },
        {
            id: 5,
            title: "Чемпіон",
            description: "Набрав 1000 очок.",
            icon: "👑",
            unlocked: user?.points >= 1000,
        },
    ];

    return (
        <main className="achievements-page">
            <div className="achievements-header">
                <h1 className="achievements-title">Досягнення</h1>
                <p className="achievements-subtitle">
                    Невеликі перемоги, які варто відзначити
                </p>
            </div>

            <div className="achievements-stats">
                <div className="stat-card">
                    <span className="stat-value">{user?.streak || 0}</span>
                    <span className="stat-label">Днів підряд</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{user?.points || 0}</span>
                    <span className="stat-label">Очок</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">
                        {badges.filter((b) => b.unlocked).length}/{badges.length}
                    </span>
                    <span className="stat-label">Бейджів</span>
                </div>
            </div>

            <div className="achievements-grid">
                {badges.map((b) => (
                    <Badge key={b.id} badge={b} />
                ))}
            </div>
        </main>
    );
}
