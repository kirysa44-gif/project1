// src/services/nutrition.js - Сервіси для роботи з харчуванням

// Збереження даних в localStorage
export const saveNutritionData = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Помилка збереження даних:", error);
        return false;
    }
};

// Отримання даних з localStorage
export const getNutritionData = (key) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error("Помилка отримання даних:", error);
        return null;
    }
};

// Розрахунок TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (userData) => {
    const { age, gender, height, weight, activityLevel, goal } = userData;
    
    // BMR розрахунок за формулою Mifflin-St Jeor
    let bmr;
    if (gender === "Чоловік" || gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Коефіцієнти активності
    const activityMultipliers = {
        sedentary: 1.2,      // Мінімальна активність
        light: 1.375,         // Легка активність (1-3 дні/тиждень)
        moderate: 1.55,       // Помірна активність (3-5 днів/тиждень)
        active: 1.725,        // Висока активність (6-7 днів/тиждень)
        veryActive: 1.9       // Дуже висока активність
    };
    
    const tdee = bmr * (activityMultipliers[activityLevel] || 1.375);
    
    // Корекція залежно від цілі
    let targetCalories = tdee;
    if (goal === "lose_weight") {
        targetCalories = tdee - 500; // Дефіцит 500 ккал
    } else if (goal === "gain_muscle") {
        targetCalories = tdee + 300; // Профіцит 300 ккал
    }
    // Для підтримки - залишаємо TDEE
    
    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        targetCalories: Math.round(targetCalories),
        goal
    };
};

// Розрахунок БЖВ на основі калорій
export const calculateMacros = (calories, proteinPercent = 30, fatPercent = 30, carbsPercent = 40) => {
    // 1г білка = 4 ккал, 1г жиру = 9 ккал, 1г вуглеводів = 4 ккал
    const protein = Math.round((calories * proteinPercent / 100) / 4);
    const fat = Math.round((calories * fatPercent / 100) / 9);
    const carbs = Math.round((calories * carbsPercent / 100) / 4);
    
    return { protein, fat, carbs };
};

// Отримання даних харчування за дату
export const getNutritionByDate = (date) => {
    const key = `nutrition_${date}`;
    return getNutritionData(key) || {
        breakfast: [],
        lunch: [],
        dinner: [],
        snack: [],
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0
    };
};

// Збереження даних харчування за дату
export const saveNutritionByDate = (date, meals) => {
    // Підрахунок загальних значень
    const totals = meals.breakfast
        .concat(meals.lunch, meals.dinner, meals.snack)
        .reduce((acc, meal) => ({
            totalCalories: acc.totalCalories + (meal.calories || 0),
            totalProtein: acc.totalProtein + (meal.protein || 0),
            totalFat: acc.totalFat + (meal.fat || 0),
            totalCarbs: acc.totalCarbs + (meal.carbs || 0)
        }), { totalCalories: 0, totalProtein: 0, totalFat: 0, totalCarbs: 0 });
    
    const dataToSave = {
        ...meals,
        ...totals,
        date
    };
    
    const key = `nutrition_${date}`;
    saveNutritionData(key, dataToSave);
    
    // Оновлюємо загальну історію
    const history = getNutritionData("nutrition_history") || [];
    const existingIndex = history.findIndex(item => item.date === date);
    
    if (existingIndex >= 0) {
        history[existingIndex] = dataToSave;
    } else {
        history.push(dataToSave);
    }
    
    saveNutritionData("nutrition_history", history);
    
    return dataToSave;
};

// Отримання історії за період
export const getNutritionHistory = (days = 7) => {
    const history = getNutritionData("nutrition_history") || [];
    const today = new Date();
    const dates = [];
    
    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
    }
    
    return dates.map(date => {
        const data = history.find(item => item.date === date);
        return data || {
            date,
            totalCalories: 0,
            totalProtein: 0,
            totalFat: 0,
            totalCarbs: 0
        };
    }).reverse();
};

