// src/components/Gamification/DailyRewardModal.jsx
import React, { useState, useEffect } from "react";
import { hasClaimedToday, generateDailyReward, claimDailyReward } from "../../services/dailyReward";
import { addXp } from "../../services/xp";
import "../../styles/gamification.css";

export default function DailyRewardModal({ onClose }) {
    const [reward, setReward] = useState(null);
    const [claimed, setClaimed] = useState(false);

    useEffect(() => {
        if (!hasClaimedToday()) {
            const newReward = generateDailyReward();
            setReward(newReward);
        } else {
            setClaimed(true);
        }
    }, []);

    const handleClaim = () => {
        if (reward && !claimed) {
            claimDailyReward(reward);
            if (reward.type === "xp") {
                addXp(reward.amount, "Щоденна нагорода");
            }
            setClaimed(true);
            setTimeout(() => {
                if (onClose) onClose();
            }, 2000);
        }
    };

    if (claimed && !reward) {
        return (
            <div className="daily-reward-overlay" onClick={onClose}>
                <div className="daily-reward-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="daily-reward-content">
                        <h2>Нагорода вже отримана!</h2>
                        <p>Поверніться завтра за новою нагородою 🎁</p>
                        <button className="daily-reward-close-btn" onClick={onClose}>
                            Закрити
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!reward) return null;

    return (
        <div className="daily-reward-overlay" onClick={onClose}>
            <div className="daily-reward-modal" onClick={(e) => e.stopPropagation()}>
                <div className="daily-reward-header">
                    <h2 className="daily-reward-title">🎁 Твій бонус дня!</h2>
                </div>

                <div className="daily-reward-content">
                    {reward.type === "xp" && (
                        <div className="reward-xp">
                            <div className="reward-icon">⭐</div>
                            <div className="reward-amount">+{reward.amount} XP</div>
                            <p className="reward-message">{reward.message}</p>
                        </div>
                    )}

                    {reward.type === "quote" && (
                        <div className="reward-quote">
                            <div className="reward-icon">💬</div>
                            <div className="reward-quote-text">"{reward.quote}"</div>
                            <p className="reward-message">{reward.message}</p>
                        </div>
                    )}

                    {reward.type === "recipe" && (
                        <div className="reward-recipe">
                            <div className="reward-icon">🍳</div>
                            <div className="reward-recipe-name">{reward.recipe.name}</div>
                            <p className="reward-message">{reward.message}</p>
                        </div>
                    )}

                    {reward.type === "badge" && (
                        <div className="reward-badge">
                            <div className="reward-icon-large">{reward.badge}</div>
                            <p className="reward-message">{reward.message}</p>
                        </div>
                    )}

                    {!claimed && (
                        <button className="daily-reward-claim-btn" onClick={handleClaim}>
                            Отримати нагороду
                        </button>
                    )}

                    {claimed && (
                        <div className="daily-reward-claimed">
                            <span>✓ Нагороду отримано!</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
