// src/pages/DailyRewardPage.jsx
import React, { useState, useEffect } from "react";
import { getRewardHistory, hasClaimedToday } from "../services/dailyReward";
import DailyRewardModal from "../components/Gamification/DailyRewardModal";
import "../styles/gamification.css";

export default function DailyRewardPage() {
    const [history, setHistory] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const data = getRewardHistory();
        setHistory(data);
        
        // Показуємо модальне вікно при відкритті сторінки, якщо нагорода не отримана
        if (!hasClaimedToday()) {
            setShowModal(true);
        }
    }, []);

    return (
        <main className="gamification-page">
            <div className="gamification-page-header">
                <h1 className="gamification-page-title">Щоденна нагорода</h1>
                <p className="gamification-page-subtitle">
                    Отримуйте щоденні нагороди за активність
                </p>
            </div>

            <div className="daily-reward-container">
                <div className="reward-history">
                    <h2 className="reward-history-title">Історія нагород</h2>
                    {history.length === 0 ? (
                        <p className="no-history">Поки що немає історії нагород</p>
                    ) : (
                        <div className="reward-history-list">
                            {history.map((item, index) => (
                                <div key={index} className="reward-history-item">
                                    <span className="reward-history-date">
                                        {new Date(item.date).toLocaleDateString('uk-UA')}
                                    </span>
                                    <span className="reward-history-type">
                                        {item.reward.type === "xp" && `⭐ ${item.reward.amount} XP`}
                                        {item.reward.type === "quote" && `💬 Цитата`}
                                        {item.reward.type === "recipe" && `🍳 ${item.reward.recipe?.name}`}
                                        {item.reward.type === "badge" && `🎖️ Бейдж`}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <DailyRewardModal onClose={() => setShowModal(false)} />
            )}
        </main>
    );
}

