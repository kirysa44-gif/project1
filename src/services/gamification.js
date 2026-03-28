// src/services/gamification.js
export const getDailyRewardHistory = () => {
    try {
        return JSON.parse(localStorage.getItem("daily_rewards_history") || "[]");
    } catch (error) {
        return [];
    }
};

