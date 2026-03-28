// src/pages/RecipeGeneratorPage.jsx
import React from "react";
import RecipeGenerator from "../components/Nutrition/RecipeGenerator";
import "../styles/nutrition.css";

export default function RecipeGeneratorPage() {
    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Генератор рецептів</h1>
                <p className="nutrition-page-subtitle">
                    Знайдіть рецепти на основі доступних інгредієнтів
                </p>
            </div>
            <RecipeGenerator />
        </main>
    );
}

