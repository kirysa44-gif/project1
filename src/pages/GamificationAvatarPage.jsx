// src/pages/GamificationAvatarPage.jsx
import React, { useState, useEffect } from "react";
import AvatarView from "../components/Gamification/AvatarView";
import XpProgress from "../components/Gamification/XpProgress";
import DailyRewardModal from "../components/Gamification/DailyRewardModal";
import "../styles/gamification.css";

export default function GamificationAvatarPage() {
    const [showReward, setShowReward] = useState(false);

    useEffect(() => {
        // Перевірка чи отримано нагороду сьогодні
        const today = new Date().toISOString().split('T')[0];
        const lastClaim = localStorage.getItem("daily_reward_last_claim");
        if (lastClaim !== today) {
            setShowReward(true);
        }
    }, []);

    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Аватар і XP</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте свій прогрес та розблоковуйте нові рівні
                </p>
            </div>

            <XpProgress />
            <AvatarView />

            {showReward && (
                <DailyRewardModal onClose={() => setShowReward(false)} />
            )}
        </main>
    );
}

