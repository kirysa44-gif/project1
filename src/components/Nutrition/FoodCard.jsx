// src/components/Nutrition/FoodCard.jsx
import React from "react";
import "../../styles/nutrition.css";

export default function FoodCard({ food, onAdd, onRemove, showRemove = false }) {
    return (
        <div className="food-card">
            <div className="food-card-header">
                <h3 className="food-card-name">{food.name}</h3>
                {showRemove && (
                    <button
                        className="food-card-remove"
                        onClick={() => onRemove(food.id)}
                        aria-label="Видалити"
                    >
                        ×
                    </button>
                )}
            </div>
            
            <div className="food-card-info">
                <div className="food-card-serving">{food.serving || "1 порція"}</div>
                <div className="food-card-macros">
                    <span className="macro-item">
                        <span className="macro-label">Кал:</span>
                        <span className="macro-value">{food.calories}</span>
                    </span>
                    <span className="macro-item">
                        <span className="macro-label">Б:</span>
                        <span className="macro-value">{food.protein}г</span>
                    </span>
                    <span className="macro-item">
                        <span className="macro-label">Ж:</span>
                        <span className="macro-value">{food.fat}г</span>
                    </span>
                    <span className="macro-item">
                        <span className="macro-label">В:</span>
                        <span className="macro-value">{food.carbs}г</span>
                    </span>
                </div>
            </div>
            
            {onAdd && (
                <button
                    className="food-card-add-btn"
                    onClick={() => onAdd(food)}
                >
                    + Додати
                </button>
            )}
        </div>
    );
}

