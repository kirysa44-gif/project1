// src/services/xp.js - Сервіси для системи XP та аватара

// Отримання даних користувача з XP
export const getUserXp = () => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        return {
            xp: user.xp || 0,
            level: user.level || 1,
            avatar: user.avatar || "default",
            title: user.title || "Новачок",
            badges: user.badges || []
        };
    } catch (error) {
        return { xp: 0, level: 1, avatar: "default", title: "Новачок", badges: [] };
    }
};

// Розрахунок XP для наступного рівня
export const getXpForNextLevel = (currentLevel) => {
    return currentLevel * 100; // 100 XP для 2 рівня, 200 для 3, тощо
};

// Розрахунок поточного рівня на основі XP
export const calculateLevel = (totalXp) => {
    let level = 1;
    let xpNeeded = 0;
    
    while (xpNeeded <= totalXp) {
        xpNeeded += level * 100;
        if (xpNeeded <= totalXp) {
            level++;
        } else {
            break;
        }
    }
    
    return level;
};

// Додавання XP
export const addXp = (amount, reason) => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        const currentXp = user.xp || 0;
        const newXp = currentXp + amount;
        const newLevel = calculateLevel(newXp);
        
        const updatedUser = {
            ...user,
            xp: newXp,
            level: newLevel
        };
        
        localStorage.setItem("userData", JSON.stringify(updatedUser));
        
        // Перевірка на новий рівень
        const levelUp = newLevel > (user.level || 1);
        
        return {
            newXp,
            newLevel,
            levelUp,
            xpGained: amount,
            reason
        };
    } catch (error) {
        console.error("Помилка додавання XP:", error);
        return null;
    }
};

// XP за різні активності
export const XP_REWARDS = {
    workout: 20,
    water: 10,
    nutrition: 5,
    achievement: 50,
    dailyReward: 15,
    sevenMinuteWorkout: 15
};

// Аватари (скини)
export const AVATARS = [
    { id: "default", name: "Базовий", unlocked: true, levelRequired: 1 },
    { id: "warrior", name: "Воїн", unlocked: false, levelRequired: 5 },
    { id: "champion", name: "Чемпіон", unlocked: false, levelRequired: 10 },
    { id: "master", name: "Майстер", unlocked: false, levelRequired: 20 },
    { id: "legend", name: "Легенда", unlocked: false, levelRequired: 50 }
];

// Титули
export const TITLES = [
    { id: "novice", name: "Новачок", levelRequired: 1 },
    { id: "beginner", name: "Початківець", levelRequired: 3 },
    { id: "intermediate", name: "Середній", levelRequired: 5 },
    { id: "advanced", name: "Просунутий", levelRequired: 10 },
    { id: "expert", name: "Експерт", levelRequired: 20 },
    { id: "master", name: "Майстер", levelRequired: 30 },
    { id: "legend", name: "Легенда", levelRequired: 50 }
];

// Отримання доступних аватарів
export const getAvailableAvatars = (userLevel) => {
    return AVATARS.filter(avatar => 
        avatar.unlocked || avatar.levelRequired <= userLevel
    );
};

// Отримання титулу за рівнем
export const getTitleByLevel = (level) => {
    const title = TITLES.filter(t => t.levelRequired <= level).pop();
    return title ? title.name : "Новачок";
};

// Оновлення титулу користувача
export const updateUserTitle = () => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        const level = user.level || 1;
        const newTitle = getTitleByLevel(level);
        
        const updatedUser = {
            ...user,
            title: newTitle
        };
        
        localStorage.setItem("userData", JSON.stringify(updatedUser));
        return newTitle;
    } catch (error) {
        console.error("Помилка оновлення титулу:", error);
        return "Новачок";
    }
};
