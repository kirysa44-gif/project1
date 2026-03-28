// src/pages/ProgressAnalyticsPage.jsx
import React, { useState, useEffect } from "react";
import { getActivityHistory, getWaterHistory } from "../services/progress";
import "../styles/progress.css";

export default function ProgressAnalyticsPage() {
    const [period, setPeriod] = useState("month");
    const [activityHistory, setActivityHistory] = useState([]);
    const [waterHistory, setWaterHistory] = useState([]);

    useEffect(() => {
        loadData();
    }, [period]);

    const loadData = () => {
        const days = period === "week" ? 7 : 30;
        const activity = getActivityHistory(days);
        const water = getWaterHistory(days);
        setActivityHistory(activity);
        setWaterHistory(water);
    };

    const calculateStats = () => {
        const workouts = activityHistory.filter(d => d.hasWorkout).length;
        const recovery = activityHistory.filter(d => d.hasRecovery).length;
        const totalWater = waterHistory.reduce((sum, d) => sum + d.amount, 0);
        const avgWater = waterHistory.length > 0 ? Math.round(totalWater / waterHistory.length) : 0;

        return { workouts, recovery, totalWater, avgWater };
    };

    const stats = calculateStats();

    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Аналітика</h1>
                <div className="analytics-period-selector">
                    <button
                        className={`period-btn ${period === "week" ? "active" : ""}`}
                        onClick={() => setPeriod("week")}
                    >
                        Тиждень
                    </button>
                    <button
                        className={`period-btn ${period === "month" ? "active" : ""}`}
                        onClick={() => setPeriod("month")}
                    >
                        Місяць
                    </button>
                </div>
            </div>

            <div className="analytics-stats-grid">
                <div className="analytics-stat-card">
                    <span className="stat-icon">💪</span>
                    <span className="stat-value">{stats.workouts}</span>
                    <span className="stat-label">Тренувань</span>
                </div>
                <div className="analytics-stat-card">
                    <span className="stat-icon">🧘</span>
                    <span className="stat-value">{stats.recovery}</span>
                    <span className="stat-label">Днів відновлення</span>
                </div>
                <div className="analytics-stat-card">
                    <span className="stat-icon">💧</span>
                    <span className="stat-value">{stats.avgWater} мл</span>
                    <span className="stat-label">Середня вода</span>
                </div>
            </div>

            <div className="analytics-charts">
                <div className="analytics-chart-card">
                    <h3>Активність за період</h3>
                    <div className="activity-chart">
                        {activityHistory.map((day, index) => {
                            const hasActivity = day.hasWorkout || day.hasRecovery || day.hasPartialWorkout;
                            return (
                                <div key={index} className="activity-chart-day">
                                    <div
                                        className={`activity-chart-bar ${hasActivity ? "active" : ""}`}
                                        style={{ height: hasActivity ? "100%" : "20%" }}
                                    ></div>
                                    <span className="activity-chart-label">
                                        {new Date(day.date).toLocaleDateString('uk-UA', { day: 'numeric' })}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </main>
    );
}
