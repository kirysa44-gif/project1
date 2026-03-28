// src/data/recipes.js - База рецептів
export const recipesDatabase = [
    {
        id: 1,
        name: "Омлет з овочами",
        description: "Поживний сніданок з яєць та свіжих овочів",
        image: "https://via.placeholder.com/300x200?text=Омлет",
        calories: 280,
        protein: 18,
        fat: 18,
        carbs: 8,
        category: "breakfast",
        ingredients: ["яйця", "помідори", "перець", "цибуля", "оливкова олія"],
        glutenFree: true,
        lactoseFree: false,
        vegan: false,
        cookingTime: 15,
        servings: 1
    },
    {
        id: 2,
        name: "Салат з авокадо та лососем",
        description: "Легкий обід з білком та корисними жирами",
        image: "https://via.placeholder.com/300x200?text=Салат",
        calories: 350,
        protein: 25,
        fat: 22,
        carbs: 12,
        category: "lunch",
        ingredients: ["лосось", "авокадо", "руккола", "оливкова олія", "лимон"],
        glutenFree: true,
        lactoseFree: true,
        vegan: false,
        cookingTime: 20,
        servings: 1
    },
    {
        id: 3,
        name: "Веганський боул з кіноа",
        description: "Повноцінний веганський обід з кіноа та овочами",
        image: "https://via.placeholder.com/300x200?text=Боул",
        calories: 420,
        protein: 15,
        fat: 12,
        carbs: 65,
        category: "lunch",
        ingredients: ["кіноа", "нут", "огірки", "помідори", "авокадо", "лимон"],
        glutenFree: true,
        lactoseFree: true,
        vegan: true,
        cookingTime: 30,
        servings: 2
    },
    {
        id: 4,
        name: "Грецький йогурт з ягодами",
        description: "Легкий сніданок або перекус",
        image: "https://via.placeholder.com/300x200?text=Йогурт",
        calories: 200,
        protein: 15,
        fat: 5,
        carbs: 25,
        category: "breakfast",
        ingredients: ["грецький йогурт", "полуниця", "малина", "мед"],
        glutenFree: true,
        lactoseFree: false,
        vegan: false,
        cookingTime: 5,
        servings: 1
    },
    {
        id: 5,
        name: "Куряче філе з овочами",
        description: "Білковий обід з курятиною та тушкованими овочами",
        image: "https://via.placeholder.com/300x200?text=Курятина",
        calories: 380,
        protein: 35,
        fat: 12,
        carbs: 20,
        category: "dinner",
        ingredients: ["куряче філе", "броколі", "морква", "цибуля", "часник"],
        glutenFree: true,
        lactoseFree: true,
        vegan: false,
        cookingTime: 35,
        servings: 2
    },
    {
        id: 6,
        name: "Смузі боул",
        description: "Освіжаючий веганський сніданок",
        image: "https://via.placeholder.com/300x200?text=Смузі",
        calories: 250,
        protein: 8,
        fat: 6,
        carbs: 45,
        category: "breakfast",
        ingredients: ["банан", "шпинат", "ягоди", "кокосове молоко", "мед"],
        glutenFree: true,
        lactoseFree: true,
        vegan: true,
        cookingTime: 10,
        servings: 1
    },
    {
        id: 7,
        name: "Тунець з рисом",
        description: "Класичний обід з рибним білком",
        image: "https://via.placeholder.com/300x200?text=Тунець",
        calories: 450,
        protein: 32,
        fat: 8,
        carbs: 55,
        category: "lunch",
        ingredients: ["тунець", "рис", "огірки", "морква", "соєвий соус"],
        glutenFree: false,
        lactoseFree: true,
        vegan: false,
        cookingTime: 25,
        servings: 2
    },
    {
        id: 8,
        name: "Веганський хумус з овочами",
        description: "Легкий веганський перекус",
        image: "https://via.placeholder.com/300x200?text=Хумус",
        calories: 180,
        protein: 8,
        fat: 10,
        carbs: 18,
        category: "snack",
        ingredients: ["нут", "тахіні", "лимон", "часник", "морква", "огірки"],
        glutenFree: true,
        lactoseFree: true,
        vegan: true,
        cookingTime: 15,
        servings: 4
    }
];

// Функція пошуку рецептів за інгредієнтами
export const findRecipesByIngredients = (ingredients, filters = {}) => {
    const lowerIngredients = ingredients.map(ing => ing.toLowerCase());
    
    return recipesDatabase.filter(recipe => {
        // Перевірка фільтрів
        if (filters.glutenFree && !recipe.glutenFree) return false;
        if (filters.lactoseFree && !recipe.lactoseFree) return false;
        if (filters.vegan && !recipe.vegan) return false;
        
        // Перевірка інгредієнтів
        const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase());
        return lowerIngredients.some(ing => 
            recipeIngredients.some(ri => ri.includes(ing) || ing.includes(ri))
        );
    });
};

// Рекомендовані рецепти
export const getRecommendedRecipes = (userGoal = "maintain", limit = 6) => {
    let filtered = [...recipesDatabase];
    
    if (userGoal === "lose_weight") {
        filtered = filtered.filter(r => r.calories < 350);
    } else if (userGoal === "gain_muscle") {
        filtered = filtered.filter(r => r.protein > 20);
    }
    
    return filtered.slice(0, limit);
};
