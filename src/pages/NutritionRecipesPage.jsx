// src/pages/NutritionRecipesPage.jsx - Рекомендовані рецепти
import React, { useState } from "react";
import { recipesDatabase, getRecipesByCategory } from "../data/recipes";
import "../styles/nutrition.css";

export default function NutritionRecipesPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [filters, setFilters] = useState({
        glutenFree: false,
        lactoseFree: false,
        vegan: false
    });

    const categories = [
        { value: "all", label: "Всі" },
        { value: "breakfast", label: "Сніданок" },
        { value: "lunch", label: "Обід" },
        { value: "dinner", label: "Вечеря" },
        { value: "snack", label: "Перекус" }
    ];

    const filteredRecipes = recipesDatabase.filter(recipe => {
        if (selectedCategory !== "all" && recipe.category !== selectedCategory) return false;
        if (filters.glutenFree && !recipe.glutenFree) return false;
        if (filters.lactoseFree && !recipe.lactoseFree) return false;
        if (filters.vegan && !recipe.vegan) return false;
        return true;
    });

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Рекомендовані рецепти</h1>
                <p className="nutrition-page-subtitle">
                    Здорові та смачні рецепти для вашого раціону
                </p>
            </div>

            <div className="recipes-filters-section">
                <div className="recipes-category-filters">
                    {categories.map(cat => (
                        <button
                            key={cat.value}
                            className={`category-filter-btn ${selectedCategory === cat.value ? "active" : ""}`}
                            onClick={() => setSelectedCategory(cat.value)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="recipes-diet-filters">
                    <label className="diet-filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.glutenFree}
                            onChange={(e) => setFilters({ ...filters, glutenFree: e.target.checked })}
                        />
                        <span>Без глютену</span>
                    </label>
                    <label className="diet-filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.lactoseFree}
                            onChange={(e) => setFilters({ ...filters, lactoseFree: e.target.checked })}
                        />
                        <span>Без лактози</span>
                    </label>
                    <label className="diet-filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.vegan}
                            onChange={(e) => setFilters({ ...filters, vegan: e.target.checked })}
                        />
                        <span>Веганські</span>
                    </label>
                </div>
            </div>

            <div className="recipes-grid">
                {filteredRecipes.map(recipe => (
                    <div key={recipe.id} className="recipe-card-large">
                        <div className="recipe-card-image">
                            <span className="recipe-emoji-large">{recipe.image}</span>
                        </div>
                        <div className="recipe-card-content">
                            <h3 className="recipe-card-name">{recipe.name}</h3>
                            <p className="recipe-card-description">{recipe.description}</p>
                            <div className="recipe-card-meta">
                                <span>⏱ {recipe.time}</span>
                                <span>🔥 {recipe.calories} ккал</span>
                            </div>
                            <div className="recipe-card-macros">
                                <span>Б: {recipe.protein}г</span>
                                <span>Ж: {recipe.fat}г</span>
                                <span>В: {recipe.carbs}г</span>
                            </div>
                            <div className="recipe-card-ingredients">
                                <strong>Інгредієнти:</strong>
                                <div className="recipe-ingredients-tags">
                                    {recipe.ingredients.map((ing, idx) => (
                                        <span key={idx} className="recipe-ingredient-tag-small">
                                            {ing}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="recipe-card-badges">
                                {recipe.glutenFree && <span className="recipe-badge-small">Без глютену</span>}
                                {recipe.lactoseFree && <span className="recipe-badge-small">Без лактози</span>}
                                {recipe.vegan && <span className="recipe-badge-small">Веган</span>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

