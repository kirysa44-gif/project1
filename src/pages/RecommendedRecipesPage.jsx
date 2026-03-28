// src/pages/RecommendedRecipesPage.jsx
import React, { useState, useEffect } from "react";
import { getRecommendedRecipes } from "../data/recipes";
import "../styles/nutrition.css";

export default function RecommendedRecipesPage() {
    const [recipes, setRecipes] = useState([]);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("userData") || "{}");
        setUser(stored);
        const recommended = getRecommendedRecipes(stored.goal || "maintain");
        setRecipes(recommended);
    }, []);

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Рекомендовані рецепти</h1>
                <p className="nutrition-page-subtitle">
                    Рецепти, підібрані під вашу ціль
                </p>
            </div>

            <div className="recipes-grid-large">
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
                                <span>🔥 {recipe.calories} ккал</span>
                            </div>
                            <div className="recipe-card-macros">
                                <span>Б: {recipe.protein}г</span>
                                <span>Ж: {recipe.fat}г</span>
                                <span>В: {recipe.carbs}г</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}

