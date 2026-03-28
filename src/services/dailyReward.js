// src/services/dailyReward.js - Сервіси для щоденної нагороди

// Перевірка чи отримана сьогодні нагорода
export const hasClaimedToday = () => {
    try {
        const lastClaim = localStorage.getItem("dailyReward_lastClaim");
        if (!lastClaim) return false;
        
        const lastClaimDate = new Date(lastClaim);
        const today = new Date();
        
        return (
            lastClaimDate.getDate() === today.getDate() &&
            lastClaimDate.getMonth() === today.getMonth() &&
            lastClaimDate.getFullYear() === today.getFullYear()
        );
    } catch (error) {
        return false;
    }
};

// Отримання історії нагород
export const getRewardHistory = () => {
    try {
        return JSON.parse(localStorage.getItem("dailyReward_history") || "[]");
    } catch (error) {
        return [];
    }
};

// Типи нагород
export const REWARD_TYPES = {
    XP: "xp",
    QUOTE: "quote",
    RECIPE: "recipe",
    BADGE: "badge"
};

// Генерація випадкової нагороди
export const generateDailyReward = () => {
    const types = Object.values(REWARD_TYPES);
    const randomType = types[Math.floor(Math.random() * types.length)];
    
    const rewards = {
        [REWARD_TYPES.XP]: {
            type: REWARD_TYPES.XP,
            amount: Math.floor(Math.random() * 50) + 10, // 10-60 XP
            message: "Отримано XP!"
        },
        [REWARD_TYPES.QUOTE]: {
            type: REWARD_TYPES.QUOTE,
            quote: getRandomQuote(),
            message: "Мотиваційна цитата дня!"
        },
        [REWARD_TYPES.RECIPE]: {
            type: REWARD_TYPES.RECIPE,
            recipe: getRandomRecipe(),
            message: "Новий рецепт для тебе!"
        },
        [REWARD_TYPES.BADGE]: {
            type: REWARD_TYPES.BADGE,
            badge: getRandomBadge(),
            message: "Новий бейдж!"
        }
    };
    
    return rewards[randomType];
};

// Мотиваційні цитати
const quotes = [
    "Кожен день — новий шанс стати краще!",
    "Ти можеш більше, ніж думаєш!",
    "Маленькі кроки ведуть до великих результатів!",
    "Сьогодні — твій день для перемоги!",
    "Сила не в тому, скільки ти піднімаєш, а в тому, скільки разів ти піднімаєшся!",
    "Тренування — це інвестиція в себе!",
    "Твій єдиний конкурент — це ти вчора!",
    "Прогрес, а не досконалість!"
];

const getRandomQuote = () => {
    return quotes[Math.floor(Math.random() * quotes.length)];
};

// Випадковий рецепт
const getRandomRecipe = () => {
    const recipes = require("../data/recipes").recipesDatabase;
    return recipes[Math.floor(Math.random() * recipes.length)];
};

// Випадковий бейдж
const badges = ["🌟", "⭐", "💫", "✨", "🎖️", "🏅", "🎗️"];
const getRandomBadge = () => {
    return badges[Math.floor(Math.random() * badges.length)];
};

// Збереження нагороди
export const claimDailyReward = (reward) => {
    try {
        const today = new Date().toISOString();
        localStorage.setItem("dailyReward_lastClaim", today);
        
        const history = getRewardHistory();
        history.push({
            date: today,
            reward
        });
        
        // Зберігаємо тільки останні 30 днів
        if (history.length > 30) {
            history.shift();
        }
        
        localStorage.setItem("dailyReward_history", JSON.stringify(history));
        
        // Якщо нагорода - XP, додаємо її
        if (reward.type === REWARD_TYPES.XP) {
            const { addXp } = require("./xp");
            addXp(reward.amount, "Щоденна нагорода");
        }
        
        return true;
    } catch (error) {
        console.error("Помилка збереження нагороди:", error);
        return false;
    }
};

