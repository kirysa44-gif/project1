// src/services/family.js - Сервіси для сімейного/командного режиму

// Отримання всіх груп
export const getFamilyGroups = () => {
    try {
        return JSON.parse(localStorage.getItem("family_groups") || "[]");
    } catch (error) {
        return [];
    }
};

// Створення групи
export const createFamilyGroup = (name) => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        const groups = getFamilyGroups();
        
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        
        const newGroup = {
            id: Date.now().toString(),
            name,
            code,
            creatorId: user.id,
            members: [{
                id: user.id,
                name: user.name,
                avatar: user.avatar || "👤",
                level: user.level || 1,
                xp: user.xp || 0,
                streak: user.streak || 0
            }],
            createdAt: new Date().toISOString(),
            totalProgress: 0
        };
        
        groups.push(newGroup);
        localStorage.setItem("family_groups", JSON.stringify(groups));
        
        // Додаємо групу до користувача
        user.familyGroupId = newGroup.id;
        localStorage.setItem("userData", JSON.stringify(user));
        
        return newGroup;
    } catch (error) {
        console.error("Помилка створення групи:", error);
        return null;
    }
};

// Приєднання до групи
export const joinFamilyGroup = (code) => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        const groups = getFamilyGroups();
        
        const group = groups.find(g => g.code === code);
        if (!group) return false;
        
        // Перевірка чи користувач вже в групі
        if (group.members.find(m => m.id === user.id)) {
            return true; // Вже в групі
        }
        
        group.members.push({
            id: user.id,
            name: user.name,
            avatar: user.avatar || "👤",
            level: user.level || 1,
            xp: user.xp || 0,
            streak: user.streak || 0
        });
        
        localStorage.setItem("family_groups", JSON.stringify(groups));
        
        // Додаємо групу до користувача
        user.familyGroupId = group.id;
        localStorage.setItem("userData", JSON.stringify(user));
        
        return true;
    } catch (error) {
        console.error("Помилка приєднання до групи:", error);
        return false;
    }
};

// Реакція на прогрес
export const reactToProgress = (memberId, reaction) => {
    try {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        const groups = getFamilyGroups();
        const group = groups.find(g => g.id === user.familyGroupId);
        
        if (!group) return false;
        
        const member = group.members.find(m => m.id === memberId);
        if (!member) return false;
        
        if (!member.reactions) member.reactions = [];
        
        const existingReaction = member.reactions.find(r => r.userId === user.id);
        if (existingReaction) {
            existingReaction.type = reaction;
        } else {
            member.reactions.push({
                userId: user.id,
                userName: user.name,
                type: reaction,
                date: new Date().toISOString()
            });
        }
        
        localStorage.setItem("family_groups", JSON.stringify(groups));
        return true;
    } catch (error) {
        console.error("Помилка реакції:", error);
        return false;
    }
};

// Оновлення прогресу групи
export const updateGroupProgress = (groupId) => {
    try {
        const groups = getFamilyGroups();
        const group = groups.find(g => g.id === groupId);
        
        if (!group) return;
        
        const totalXp = group.members.reduce((sum, m) => sum + (m.xp || 0), 0);
        const avgLevel = group.members.reduce((sum, m) => sum + (m.level || 1), 0) / group.members.length;
        const totalStreak = group.members.reduce((sum, m) => sum + (m.streak || 0), 0);
        
        group.totalProgress = Math.round((totalXp / 1000 + avgLevel + totalStreak) / 3);
        
        localStorage.setItem("family_groups", JSON.stringify(groups));
    } catch (error) {
        console.error("Помилка оновлення прогресу:", error);
    }
};

