// src/pages/NutritionRecipeGeneratorPage.jsx
import React from "react";
import RecipeGenerator from "../components/Nutrition/RecipeGenerator";
import "../styles/nutrition.css";

export default function NutritionRecipeGeneratorPage() {
    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Генератор рецептів</h1>
                <p className="nutrition-page-subtitle">
                    Введіть інгредієнти, які у вас є, і отримайте рецепти
                </p>
            </div>
            <RecipeGenerator />
        </main>
    );
}

