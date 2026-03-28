// src/components/Nutrition/RecipeGenerator.jsx
import React, { useState, useMemo } from "react";
import { findRecipesByIngredients } from "../../data/recipes";
import FoodCard from "./FoodCard";
import "../../styles/nutrition.css";

export default function RecipeGenerator() {
    const [ingredients, setIngredients] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [filters, setFilters] = useState({
        glutenFree: false,
        lactoseFree: false,
        vegan: false
    });
    const [recipes, setRecipes] = useState([]);

    const commonIngredients = [
        "яйця", "молоко", "борошно", "цукор", "сіль", "перець",
        "помідори", "огірки", "цибуля", "часник", "морква",
        "картопля", "рис", "гречка", "куряче філе", "лосось",
        "тунець", "авокадо", "шпинат", "броколі", "нут",
        "кіноа", "оливкова олія", "лимон", "мед", "йогурт"
    ];

    const handleAddIngredient = (ingredient) => {
        const trimmed = ingredient.trim().toLowerCase();
        if (trimmed && !ingredients.includes(trimmed)) {
            setIngredients([...ingredients, trimmed]);
            setInputValue("");
        }
    };

    const handleRemoveIngredient = (ingredient) => {
        setIngredients(ingredients.filter(ing => ing !== ingredient));
    };

    const handleSearch = () => {
        if (ingredients.length === 0) {
            alert("Додайте хоча б один інгредієнт");
            return;
        }
        const found = findRecipesByIngredients(ingredients, filters);
        setRecipes(found);
    };

    const filteredCommonIngredients = useMemo(() => {
        if (!inputValue) return commonIngredients.slice(0, 10);
        return commonIngredients.filter(ing => 
            ing.toLowerCase().includes(inputValue.toLowerCase())
        ).slice(0, 10);
    }, [inputValue]);

    return (
        <div className="recipe-generator-container">
            <div className="recipe-generator-header">
                <h2 className="recipe-generator-title">Генератор рецептів</h2>
                <p className="recipe-generator-subtitle">
                    Введіть інгредієнти, які у вас є, і ми знайдемо рецепти
                </p>
            </div>

            <div className="recipe-generator-input-section">
                <div className="ingredients-input-wrapper">
                    <input
                        type="text"
                        className="ingredients-input"
                        placeholder="Введіть інгредієнт..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === "Enter" && inputValue.trim()) {
                                handleAddIngredient(inputValue);
                            }
                        }}
                    />
                    <button
                        className="add-ingredient-btn"
                        onClick={() => handleAddIngredient(inputValue)}
                    >
                        Додати
                    </button>
                </div>

                {inputValue && filteredCommonIngredients.length > 0 && (
                    <div className="common-ingredients-suggestions">
                        {filteredCommonIngredients.map((ing, index) => (
                            <button
                                key={index}
                                className="ingredient-suggestion"
                                onClick={() => handleAddIngredient(ing)}
                            >
                                {ing}
                            </button>
                        ))}
                    </div>
                )}

                <div className="selected-ingredients">
                    {ingredients.map((ing, index) => (
                        <div key={index} className="ingredient-tag">
                            <span>{ing}</span>
                            <button
                                className="ingredient-remove"
                                onClick={() => handleRemoveIngredient(ing)}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="recipe-filters">
                <h3 className="filters-title">Фільтри</h3>
                <div className="filters-grid">
                    <label className="filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.glutenFree}
                            onChange={(e) => setFilters({ ...filters, glutenFree: e.target.checked })}
                        />
                        <span>Без глютену</span>
                    </label>
                    <label className="filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.lactoseFree}
                            onChange={(e) => setFilters({ ...filters, lactoseFree: e.target.checked })}
                        />
                        <span>Без лактози</span>
                    </label>
                    <label className="filter-checkbox">
                        <input
                            type="checkbox"
                            checked={filters.vegan}
                            onChange={(e) => setFilters({ ...filters, vegan: e.target.checked })}
                        />
                        <span>Веганські</span>
                    </label>
                </div>
            </div>

            <button className="search-recipes-btn" onClick={handleSearch}>
                Знайти рецепти
            </button>

            {recipes.length > 0 && (
                <div className="recipes-results">
                    <h3 className="results-title">Знайдено рецептів: {recipes.length}</h3>
                    <div className="recipes-grid">
                        {recipes.map(recipe => (
                            <div key={recipe.id} className="recipe-card-large">
                                <div className="recipe-card-image">
                                    <img src={recipe.image} alt={recipe.name} />
                                    <div className="recipe-badges">
                                        {recipe.glutenFree && <span className="recipe-badge">Без глютену</span>}
                                        {recipe.lactoseFree && <span className="recipe-badge">Без лактози</span>}
                                        {recipe.vegan && <span className="recipe-badge vegan">Веган</span>}
                                    </div>
                                </div>
                                <div className="recipe-card-content">
                                    <h3 className="recipe-card-name">{recipe.name}</h3>
                                    <p className="recipe-card-description">{recipe.description}</p>
                                    <div className="recipe-card-meta">
                                        <span>⏱️ {recipe.cookingTime} хв</span>
                                        <span>🍽️ {recipe.servings} порцій</span>
                                    </div>
                                    <div className="recipe-card-macros">
                                        <span>Кал: {recipe.calories}</span>
                                        <span>Б: {recipe.protein}г</span>
                                        <span>Ж: {recipe.fat}г</span>
                                        <span>В: {recipe.carbs}г</span>
                                    </div>
                                    <div className="recipe-card-ingredients">
                                        <strong>Інгредієнти:</strong>
                                        <div className="ingredients-list">
                                            {recipe.ingredients.map((ing, idx) => (
                                                <span key={idx} className="ingredient-item">{ing}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {recipes.length === 0 && ingredients.length > 0 && (
                <div className="no-recipes">
                    <p>Рецептів не знайдено. Спробуйте інші інгредієнти або змініть фільтри.</p>
                </div>
            )}
        </div>
    );
}
