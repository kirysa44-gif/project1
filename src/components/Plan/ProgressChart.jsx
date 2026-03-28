// src/components/Plan/ProgressChart.jsx
import React, { useEffect, useState } from "react";
import "../../styles/progress-chart.css";

export default function ProgressChart({ user }) {
    const [animatedProgress, setAnimatedProgress] = useState(0);
    const progress = user?.points ? Math.min((user.points / 100) * 100, 100) : 0;

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedProgress(progress);
        }, 300);
        return () => clearTimeout(timer);
    }, [progress]);

    const weekProgress = [
        { day: "Пн", completed: true },
        { day: "Вт", completed: true },
        { day: "Ср", completed: false },
        { day: "Чт", completed: false },
        { day: "Пт", completed: false },
        { day: "Сб", completed: false },
        { day: "Нд", completed: false },
    ];

    return (
        <div className="progress-chart">
            <div className="progress-chart-header">
                <h2 className="progress-title">Твій прогрес</h2>
                <div className="progress-stats">
                    <div className="stat-item">
                        <span className="stat-number">{user?.points || 0}</span>
                        <span className="stat-text">Очок</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">{user?.streak || 0}</span>
                        <span className="stat-text">Днів підряд</span>
                    </div>
                </div>
            </div>

            <div className="progress-bar-container">
                <div className="progress-bar-label">
                    <span>Загальний прогрес</span>
                    <span>{Math.round(animatedProgress)}%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${animatedProgress}%` }}
                    ></div>
                </div>
            </div>

            <div className="week-progress">
                <h3 className="week-progress-title">Тиждень</h3>
                <div className="week-days">
                    {weekProgress.map((item, index) => (
                        <div
                            key={index}
                            className={`week-day ${item.completed ? "completed" : ""}`}
                        >
                            <div className="week-day-circle">
                                {item.completed ? "✓" : ""}
                            </div>
                            <span className="week-day-label">{item.day}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
