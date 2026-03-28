// src/pages/GamificationDailyRewardPage.jsx
import React, { useState, useEffect } from "react";
import DailyRewardModal from "../components/Gamification/DailyRewardModal";
import { getDailyRewardHistory } from "../services/gamification";
import "../styles/gamification.css";

export default function GamificationDailyRewardPage() {
    const [showModal, setShowModal] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        checkDailyReward();
        loadHistory();
    }, []);

    const checkDailyReward = () => {
        const today = new Date().toISOString().split('T')[0];
        const lastClaim = localStorage.getItem("daily_reward_last_claim");
        if (lastClaim !== today) {
            setShowModal(true);
        }
    };

    const loadHistory = () => {
        const data = JSON.parse(localStorage.getItem("daily_rewards_history") || "[]");
        setHistory(data.slice(-7).reverse()); // Останні 7 днів
    };

    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Щоденна нагорода</h1>
                <p className="progress-page-subtitle">
                    Отримуйте бонуси щодня
                </p>
            </div>

            <div className="daily-reward-container">
                <button
                    className="claim-reward-btn"
                    onClick={() => setShowModal(true)}
                >
                    Отримати нагороду дня
                </button>

                {history.length > 0 && (
                    <div className="reward-history">
                        <h3 className="history-title">Історія нагород</h3>
                        <div className="history-list">
                            {history.map((item, idx) => (
                                <div key={idx} className="history-item">
                                    <span className="history-date">
                                        {new Date(item.date).toLocaleDateString('uk-UA')}
                                    </span>
                                    <span className="history-reward">
                                        {item.reward.icon} {item.reward.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <DailyRewardModal onClose={() => {
                    setShowModal(false);
                    loadHistory();
                }} />
            )}
        </main>
    );
}

