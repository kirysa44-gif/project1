// src/data/sevenMinuteWorkouts.js - Тренування за 7 хвилин
export const sevenMinuteWorkouts = [
    {
        id: 1,
        name: "Кардіо за 7 хвилин",
        category: "cardio",
        description: "Інтенсивне кардіо тренування для спалювання калорій",
        exercises: [
            { name: "Біг на місці", duration: 30, rest: 10, icon: "🏃" },
            { name: "Берпі", duration: 30, rest: 10, icon: "💪" },
            { name: "Високі коліна", duration: 30, rest: 10, icon: "🦵" },
            { name: "Планка", duration: 30, rest: 10, icon: "🧘" },
            { name: "Присідання", duration: 30, rest: 10, icon: "🦵" },
            { name: "Віджимання", duration: 30, rest: 10, icon: "💪" },
            { name: "Альпініст", duration: 30, rest: 10, icon: "⛰️" },
            { name: "Стрибки", duration: 30, rest: 10, icon: "🦘" }
        ],
        calories: 80,
        difficulty: "medium"
    },
    {
        id: 2,
        name: "Розтяжка за 7 хвилин",
        category: "stretch",
        description: "Плавна розтяжка для гнучкості та релаксації",
        exercises: [
            { name: "Розтяжка шиї", duration: 30, rest: 10, icon: "🧘" },
            { name: "Розтяжка плечей", duration: 30, rest: 10, icon: "🤲" },
            { name: "Наклони вперед", duration: 30, rest: 10, icon: "🙇" },
            { name: "Розтяжка спини", duration: 30, rest: 10, icon: "🧘" },
            { name: "Розтяжка ніг", duration: 30, rest: 10, icon: "🦵" },
            { name: "Поза голуба", duration: 30, rest: 10, icon: "🕊️" },
            { name: "Дитяча поза", duration: 30, rest: 10, icon: "🧘" },
            { name: "Шавасана", duration: 30, rest: 10, icon: "😌" }
        ],
        calories: 30,
        difficulty: "easy"
    },
    {
        id: 3,
        name: "Зарядка за 7 хвилин",
        category: "warmup",
        description: "Енергійна зарядка для пробудження",
        exercises: [
            { name: "Обертання руками", duration: 30, rest: 10, icon: "🌀" },
            { name: "Наклони", duration: 30, rest: 10, icon: "🙇" },
            { name: "Присідання", duration: 30, rest: 10, icon: "🦵" },
            { name: "Віджимання", duration: 30, rest: 10, icon: "💪" },
            { name: "Планка", duration: 30, rest: 10, icon: "🧘" },
            { name: "Стрибки", duration: 30, rest: 10, icon: "🦘" },
            { name: "Біг на місці", duration: 30, rest: 10, icon: "🏃" },
            { name: "Розтяжка", duration: 30, rest: 10, icon: "🧘" }
        ],
        calories: 60,
        difficulty: "easy"
    }
];

// Отримання тренування за категорією
export const getWorkoutByCategory = (category) => {
    return sevenMinuteWorkouts.find(w => w.category === category) || sevenMinuteWorkouts[0];
};

// Отримання всіх категорій
export const getCategories = () => {
    return [...new Set(sevenMinuteWorkouts.map(w => w.category))];
};

