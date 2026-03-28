// src/data/foods.js - База продуктів та страв
export const foodsDatabase = [
    // Сніданки
    { id: 1, name: "Вівсянка з бананом", category: "breakfast", calories: 350, protein: 12, fat: 8, carbs: 55, serving: "1 порція (250г)" },
    { id: 2, name: "Яєчня з овочами", category: "breakfast", calories: 280, protein: 18, fat: 20, carbs: 5, serving: "2 яйця + овочі" },
    { id: 3, name: "Грецький йогурт з ягодами", category: "breakfast", calories: 200, protein: 15, fat: 5, carbs: 25, serving: "200г" },
    { id: 4, name: "Тост з авокадо", category: "breakfast", calories: 320, protein: 8, fat: 18, carbs: 35, serving: "2 тости" },
    
    // Обіди
    { id: 5, name: "Куряче філе з рисом", category: "lunch", calories: 450, protein: 35, fat: 8, carbs: 50, serving: "150г куряти + 100г рису" },
    { id: 6, name: "Лосось з овочами", category: "lunch", calories: 380, protein: 30, fat: 20, carbs: 15, serving: "150г лосося" },
    { id: 7, name: "Салат з куркою", category: "lunch", calories: 320, protein: 25, fat: 12, carbs: 25, serving: "300г" },
    { id: 8, name: "Паста з індичкою", category: "lunch", calories: 480, protein: 28, fat: 15, carbs: 55, serving: "250г" },
    
    // Вечері
    { id: 9, name: "Рибне філе з овочами", category: "dinner", calories: 300, protein: 25, fat: 10, carbs: 20, serving: "150г риби" },
    { id: 10, name: "Творог з горіхами", category: "dinner", calories: 250, protein: 20, fat: 12, carbs: 15, serving: "200г" },
    { id: 11, name: "Омлет з овочами", category: "dinner", calories: 280, protein: 18, fat: 18, carbs: 8, serving: "3 яйця" },
    { id: 12, name: "Салат з тунцем", category: "dinner", calories: 290, protein: 28, fat: 15, carbs: 12, serving: "250г" },
    
    // Перекуси
    { id: 13, name: "Яблуко", category: "snack", calories: 80, protein: 0.5, fat: 0.3, carbs: 21, serving: "1 середнє (150г)" },
    { id: 14, name: "Горіхи (мікс)", category: "snack", calories: 200, protein: 5, fat: 18, carbs: 6, serving: "30г" },
    { id: 15, name: "Протеїновий коктейль", category: "snack", calories: 150, protein: 25, fat: 2, carbs: 8, serving: "1 порція" },
    { id: 16, name: "Банан", category: "snack", calories: 105, protein: 1.3, fat: 0.4, carbs: 27, serving: "1 середній (120г)" },
];

// Категорії прийомів їжі
export const mealCategories = {
    breakfast: "Сніданок",
    lunch: "Обід",
    dinner: "Вечеря",
    snack: "Перекус"
};

// Базові продукти для калькулятора
export const baseFoods = [
    { name: "Куряче філе", calories: 165, protein: 31, fat: 3.6, carbs: 0, per: "100г" },
    { name: "Яйце", calories: 155, protein: 13, fat: 11, carbs: 1.1, per: "1 шт" },
    { name: "Рис", calories: 130, protein: 2.7, fat: 0.3, carbs: 28, per: "100г (вареного)" },
    { name: "Гречка", calories: 101, protein: 3.4, fat: 0.6, carbs: 20, per: "100г (вареного)" },
    { name: "Лосось", calories: 208, protein: 20, fat: 13, carbs: 0, per: "100г" },
    { name: "Творог", calories: 98, protein: 11, fat: 4.3, carbs: 3.4, per: "100г" },
    { name: "Авокадо", calories: 160, protein: 2, fat: 15, carbs: 9, per: "100г" },
    { name: "Банан", calories: 89, protein: 1.1, fat: 0.3, carbs: 23, per: "100г" },
];

