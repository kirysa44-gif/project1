// src/services/progress.js - Сервіси для модуля прогресу та гідратації

// Збереження даних активності за дату
export const saveActivityData = (date, data) => {
    try {
        const key = `activity_${date}`;
        localStorage.setItem(key, JSON.stringify(data));
        
        // Оновлюємо історію
        const history = getActivityHistory();
        const existingIndex = history.findIndex(item => item.date === date);
        
        if (existingIndex >= 0) {
            history[existingIndex] = { date, ...data };
        } else {
            history.push({ date, ...data });
        }
        
        localStorage.setItem("activity_history", JSON.stringify(history));
        return true;
    } catch (error) {
        console.error("Помилка збереження даних активності:", error);
        return false;
    }
};

// Отримання даних активності за дату
export const getActivityData = (date) => {
    try {
        const key = `activity_${date}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : {
            date,
            hasWorkout: false,
            hasRecovery: false,
            hasPartialWorkout: false,
            waterAmount: 0,
            mood: null,
            notes: ""
        };
    } catch (error) {
        console.error("Помилка отримання даних активності:", error);
        return null;
    }
};

// Отримання історії активності
export const getActivityHistory = (days = 30) => {
    try {
        const history = JSON.parse(localStorage.getItem("activity_history") || "[]");
        const today = new Date();
        const dates = [];
        
        for (let i = 0; i < days; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        
        return dates.map(date => {
            const data = history.find(item => item.date === date);
            return data || getActivityData(date);
        }).reverse();
    } catch (error) {
        console.error("Помилка отримання історії:", error);
        return [];
    }
};

// Визначення статусу дня
export const getDayStatus = (activityData) => {
    if (!activityData) return "none";
    
    if (activityData.hasWorkout) return "workout";
    if (activityData.hasRecovery) return "recovery";
    if (activityData.hasPartialWorkout) return "partial";
    
    return "none";
};

// Розрахунок добової норми води
export const calculateWaterGoal = (weight, customGoal = null) => {
    if (customGoal) return customGoal;
    return Math.round(weight * 30); // 30 мл на кг ваги
};

// Збереження даних води за дату
export const saveWaterData = (date, amount) => {
    try {
        const key = `water_${date}`;
        localStorage.setItem(key, JSON.stringify({ date, amount }));
        
        // Оновлюємо історію
        const history = getWaterHistory();
        const existingIndex = history.findIndex(item => item.date === date);
        
        if (existingIndex >= 0) {
            history[existingIndex] = { date, amount };
        } else {
            history.push({ date, amount });
        }
        
        localStorage.setItem("water_history", JSON.stringify(history));
        return true;
    } catch (error) {
        console.error("Помилка збереження даних води:", error);
        return false;
    }
};

// Отримання даних води за дату
export const getWaterData = (date) => {
    try {
        const key = `water_${date}`;
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data).amount : 0;
    } catch (error) {
        console.error("Помилка отримання даних води:", error);
        return 0;
    }
};

// Отримання історії води
export const getWaterHistory = (days = 7) => {
    try {
        const history = JSON.parse(localStorage.getItem("water_history") || "[]");
        const today = new Date();
        const dates = [];
        
        for (let i = 0; i < days; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            dates.push(date.toISOString().split('T')[0]);
        }
        
        return dates.map(date => {
            const data = history.find(item => item.date === date);
            return data || { date, amount: 0 };
        }).reverse();
    } catch (error) {
        console.error("Помилка отримання історії води:", error);
        return [];
    }
};

// Збереження оцінки ефективності тренування
export const saveWorkoutEfficiency = (data) => {
    try {
        const history = JSON.parse(localStorage.getItem("workout_efficiency_history") || "[]");
        history.push(data);
        
        // Зберігаємо тільки останні 100 записів
        if (history.length > 100) {
            history.shift();
        }
        
        localStorage.setItem("workout_efficiency_history", JSON.stringify(history));
        
        // Оновлюємо рекомендації на основі оцінок
        updateWorkoutRecommendations(history);
        
        return true;
    } catch (error) {
        console.error("Помилка збереження оцінки:", error);
        return false;
    }
};

// Оновлення рекомендацій на основі оцінок
const updateWorkoutRecommendations = (history) => {
    try {
        const recent = history.slice(-10);
        const avgRating = recent.reduce((sum, h) => sum + h.rating, 0) / recent.length;
        const avgFatigue = recent.reduce((sum, h) => sum + h.fatigue, 0) / recent.length;
        
        const recommendations = {
            avgRating,
            avgFatigue,
            suggestion: avgFatigue > 4 ? "Рекомендуємо більше відновлення" : 
                       avgRating < 3 ? "Спробуйте зменшити інтенсивність" : 
                       "Продовжуйте в тому ж темпі"
        };
        
        localStorage.setItem("workout_recommendations", JSON.stringify(recommendations));
    } catch (error) {
        console.error("Помилка оновлення рекомендацій:", error);
    }
};

// Перевірка досягнень
export const checkAchievements = (activityData, waterData) => {
    const achievements = JSON.parse(localStorage.getItem("achievements") || "[]");
    const history = getActivityHistory(365);
    const waterHistory = getWaterHistory(30);
    
    const newAchievements = [];
    
    // Перевірка досягнень
    const streak = calculateStreak(history);
    const totalActiveDays = history.filter(d => getDayStatus(d) !== "none").length;
    const waterStreak = calculateWaterStreak(waterHistory);
    
    // "5 днів підряд"
    if (streak >= 5 && !achievements.find(a => a.id === "streak_5")) {
        newAchievements.push({
            id: "streak_5",
            title: "5 днів підряд",
            description: "Виконано тренування 5 днів поспіль",
            icon: "🔥",
            unlocked: true,
            unlockedAt: new Date().toISOString()
        });
    }
    
    // "Водний герой"
    if (waterStreak >= 7 && !achievements.find(a => a.id === "water_hero")) {
        newAchievements.push({
            id: "water_hero",
            title: "Водний герой",
            description: "Досягнута водна норма 7 днів поспіль",
            icon: "💦",
            unlocked: true,
            unlockedAt: new Date().toISOString()
        });
    }
    
    // "Місячний марафонець"
    const monthlyWorkouts = history.filter(d => getDayStatus(d) === "workout").length;
    if (monthlyWorkouts >= 20 && !achievements.find(a => a.id === "monthly_marathon")) {
        newAchievements.push({
            id: "monthly_marathon",
            title: "Місячний марафонець",
            description: "20+ тренувань у місяці",
            icon: "🎯",
            unlocked: true,
            unlockedAt: new Date().toISOString()
        });
    }
    
    // "365 активних днів"
    if (totalActiveDays >= 365 && !achievements.find(a => a.id === "year_active")) {
        newAchievements.push({
            id: "year_active",
            title: "365 активних днів",
            description: "Загалом 365 активних днів",
            icon: "📆",
            unlocked: true,
            unlockedAt: new Date().toISOString()
        });
    }
    
    // Оновлюємо досягнення
    if (newAchievements.length > 0) {
        const allAchievements = [...achievements, ...newAchievements];
        localStorage.setItem("achievements", JSON.stringify(allAchievements));
        return newAchievements;
    }
    
    return [];
};

// Розрахунок серії днів
export const calculateStreak = (history) => {
    let streak = 0;
    for (let i = history.length - 1; i >= 0; i--) {
        const status = getDayStatus(history[i]);
        if (status === "workout" || status === "partial") {
            streak++;
        } else if (status === "none" && streak > 0) {
            break;
        }
    }
    return streak;
};

// Розрахунок серії води
export const calculateWaterStreak = (waterHistory) => {
    const user = JSON.parse(localStorage.getItem("userData") || "{}");
    const goal = calculateWaterGoal(user.weight || 70);
    
    let streak = 0;
    for (let i = waterHistory.length - 1; i >= 0; i--) {
        if (waterHistory[i].amount >= goal) {
            streak++;
        } else {
            break;
        }
    }
    return streak;
};

// Отримання всіх досягнень
export const getAllAchievements = () => {
    const unlocked = JSON.parse(localStorage.getItem("achievements") || "[]");
    const history = getActivityHistory(365);
    const waterHistory = getWaterHistory(30);
    
    const streak = calculateStreak(history);
    const totalActiveDays = history.filter(d => getDayStatus(d) !== "none").length;
    const waterStreak = calculateWaterStreak(waterHistory);
    const monthlyWorkouts = history.filter(d => getDayStatus(d) === "workout").length;
    
    const allAchievements = [
        {
            id: "streak_5",
            title: "5 днів підряд",
            description: "Виконано тренування 5 днів поспіль",
            icon: "🔥",
            unlocked: unlocked.find(a => a.id === "streak_5") !== undefined,
            progress: Math.min(streak, 5),
            target: 5
        },
        {
            id: "water_hero",
            title: "Водний герой",
            description: "Досягнута водна норма 7 днів поспіль",
            icon: "💦",
            unlocked: unlocked.find(a => a.id === "water_hero") !== undefined,
            progress: Math.min(waterStreak, 7),
            target: 7
        },
        {
            id: "monthly_marathon",
            title: "Місячний марафонець",
            description: "20+ тренувань у місяці",
            icon: "🎯",
            unlocked: unlocked.find(a => a.id === "monthly_marathon") !== undefined,
            progress: Math.min(monthlyWorkouts, 20),
            target: 20
        },
        {
            id: "balance_day",
            title: "Баланс дня",
            description: "Виконано тренування, відновлення, харчування і воду в один день",
            icon: "🧘",
            unlocked: false,
            progress: 0,
            target: 1
        },
        {
            id: "year_active",
            title: "365 активних днів",
            description: "Загалом 365 активних днів",
            icon: "📆",
            unlocked: unlocked.find(a => a.id === "year_active") !== undefined,
            progress: Math.min(totalActiveDays, 365),
            target: 365
        }
    ];
    
    return allAchievements;
};

// Налаштування нагадувань
export const getNotificationSettings = () => {
    try {
        const settings = localStorage.getItem("notification_settings");
        return settings ? JSON.parse(settings) : {
            enabled: false,
            frequency: 2, // години
            waterReminders: true,
            workoutReminders: false
        };
    } catch (error) {
        return {
            enabled: false,
            frequency: 2,
            waterReminders: true,
            workoutReminders: false
        };
    }
};

export const saveNotificationSettings = (settings) => {
    try {
        localStorage.setItem("notification_settings", JSON.stringify(settings));
        return true;
    } catch (error) {
        console.error("Помилка збереження налаштувань:", error);
        return false;
    }
};

// Мотиваційні фрази
export const motivationalPhrases = [
    { type: "water", text: "💧 У тебе сьогодні ціль — {goal} мл. Залишилось {remaining} мл!", icon: "💧" },
    { type: "water", text: "🚰 Тіло на 70% з води. Дай йому ще ковток!", icon: "🚰" },
    { type: "workout", text: "🧠 Навіть 10 хв тренування — краще, ніж нуль!", icon: "🧠" },
    { type: "recovery", text: "🧘 Медитація = відновлення м'язів + розуму. 5 хв зараз?", icon: "🧘" },
    { type: "general", text: "💪 Ти можеш більше, ніж думаєш!", icon: "💪" },
    { type: "general", text: "🌟 Кожен день — новий шанс стати краще!", icon: "🌟" },
    { type: "water", text: "💧 Вода — це життя. Пий регулярно!", icon: "💧" },
    { type: "workout", text: "🔥 Сьогодні — твій день для тренування!", icon: "🔥" }
];

export const getRandomPhrase = (type = null, waterGoal = null, waterCurrent = null) => {
    let phrases = type ? motivationalPhrases.filter(p => p.type === type || p.type === "general") : motivationalPhrases;
    const phrase = phrases[Math.floor(Math.random() * phrases.length)];
    
    if (phrase.text.includes("{goal}") && waterGoal) {
        phrase.text = phrase.text.replace("{goal}", waterGoal);
    }
    if (phrase.text.includes("{remaining}") && waterGoal && waterCurrent !== null) {
        const remaining = Math.max(0, waterGoal - waterCurrent);
        phrase.text = phrase.text.replace("{remaining}", remaining);
    }
    
    return phrase;
};
