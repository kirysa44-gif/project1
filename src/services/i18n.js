// src/services/i18n.js - Система локалізації

const translations = {
    uk: {
        // Загальні
        home: "Головна",
        workouts: "Тренування",
        calendar: "Календар прогресу",
        nutrition: "Мій раціон",
        water: "Вода",
        mealPlans: "Плани харчування",
        calculator: "Калькулятор",
        recipes: "Рекомендовані рецепти",
        recipeGenerator: "Генератор рецептів",
        recovery: "Відновлення",
        notifications: "Нагадування",
        analytics: "Аналітика",
        trainingEffectiveness: "Оцінка ефективності",
        avatar: "Аватар і XP",
        familyMode: "Сімейний режим",
        sevenMinute: "Тренування за 7 хвилин",
        dailyReward: "Щоденна нагорода",
        settings: "Налаштування",
        
        // Дії
        save: "Зберегти",
        cancel: "Скасувати",
        delete: "Видалити",
        edit: "Редагувати",
        add: "Додати",
        close: "Закрити",
        
        // Повідомлення
        saved: "Збережено!",
        error: "Помилка",
        loading: "Завантаження...",
        
        // Налаштування
        language: "Мова",
        theme: "Тема",
        lightTheme: "Світла",
        darkTheme: "Темна",
        notifications: "Сповіщення",
        account: "Акаунт"
    },
    en: {
        home: "Home",
        workouts: "Workouts",
        calendar: "Progress Calendar",
        nutrition: "My Diet",
        water: "Water",
        mealPlans: "Meal Plans",
        calculator: "Calculator",
        recipes: "Recommended Recipes",
        recipeGenerator: "Recipe Generator",
        recovery: "Recovery",
        notifications: "Notifications",
        analytics: "Analytics",
        trainingEffectiveness: "Training Effectiveness",
        avatar: "Avatar & XP",
        familyMode: "Family Mode",
        sevenMinute: "7-Minute Workout",
        dailyReward: "Daily Reward",
        settings: "Settings",
        
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        add: "Add",
        close: "Close",
        
        saved: "Saved!",
        error: "Error",
        loading: "Loading...",
        
        language: "Language",
        theme: "Theme",
        lightTheme: "Light",
        darkTheme: "Dark",
        notifications: "Notifications",
        account: "Account"
    },
    pl: {
        home: "Strona główna",
        workouts: "Treningi",
        calendar: "Kalendarz postępów",
        nutrition: "Moja dieta",
        water: "Woda",
        mealPlans: "Plany posiłków",
        calculator: "Kalkulator",
        recipes: "Polecane przepisy",
        recipeGenerator: "Generator przepisów",
        recovery: "Regeneracja",
        notifications: "Powiadomienia",
        analytics: "Analityka",
        trainingEffectiveness: "Skuteczność treningu",
        avatar: "Awatar i XP",
        familyMode: "Tryb rodzinny",
        sevenMinute: "Trening 7 minut",
        dailyReward: "Dzienna nagroda",
        settings: "Ustawienia",
        
        save: "Zapisz",
        cancel: "Anuluj",
        delete: "Usuń",
        edit: "Edytuj",
        add: "Dodaj",
        close: "Zamknij",
        
        saved: "Zapisano!",
        error: "Błąd",
        loading: "Ładowanie...",
        
        language: "Język",
        theme: "Motyw",
        lightTheme: "Jasny",
        darkTheme: "Ciemny",
        notifications: "Powiadomienia",
        account: "Konto"
    }
};

// Отримання поточної мови
export const getCurrentLanguage = () => {
    try {
        return localStorage.getItem("app_language") || "uk";
    } catch (error) {
        return "uk";
    }
};

// Встановлення мови
export const setLanguage = (lang) => {
    try {
        localStorage.setItem("app_language", lang);
        return true;
    } catch (error) {
        console.error("Помилка збереження мови:", error);
        return false;
    }
};

// Функція перекладу
export const t = (key, lang = null) => {
    const currentLang = lang || getCurrentLanguage();
    const translation = translations[currentLang];
    
    if (!translation) {
        console.warn(`Мова ${currentLang} не знайдена, використовується українська`);
        return translations.uk[key] || key;
    }
    
    return translation[key] || translations.uk[key] || key;
};

// Хук для React компонентів
export const useTranslation = () => {
    const [language, setLang] = React.useState(getCurrentLanguage());
    
    const changeLanguage = (newLang) => {
        setLanguage(newLang);
        setLanguage(newLang);
    };
    
    return {
        t: (key) => t(key, language),
        language,
        changeLanguage
    };
};
