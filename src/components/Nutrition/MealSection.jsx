// src/components/Nutrition/MealSection.jsx
import React, { useState } from "react";
import FoodCard from "./FoodCard";
import FoodSearchModal from "./FoodSearchModal";
import "../../styles/nutrition.css";

export default function MealSection({ 
    title, 
    icon, 
    meals, 
    onAddMeal, 
    onRemoveMeal,
    totalCalories = 0,
    totalProtein = 0,
    totalFat = 0,
    totalCarbs = 0
}) {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="meal-section">
            <div className="meal-section-header">
                <div className="meal-section-title-wrapper">
                    <span className="meal-section-icon">{icon}</span>
                    <h2 className="meal-section-title">{title}</h2>
                </div>
                <button
                    className="meal-section-add-btn"
                    onClick={() => setShowModal(true)}
                >
                    + Додати продукт
                </button>
            </div>

            {meals.length > 0 && (
                <div className="meal-section-totals">
                    <span>Кал: <strong>{totalCalories}</strong></span>
                    <span>Б: <strong>{totalProtein}г</strong></span>
                    <span>Ж: <strong>{totalFat}г</strong></span>
                    <span>В: <strong>{totalCarbs}г</strong></span>
                </div>
            )}

            <div className="meal-section-foods">
                {meals.length === 0 ? (
                    <div className="meal-section-empty">
                        <p>Поки що нічого не додано</p>
                        <button
                            className="meal-section-empty-btn"
                            onClick={() => setShowModal(true)}
                        >
                            Додати перший продукт
                        </button>
                    </div>
                ) : (
                    meals.map((food) => (
                        <FoodCard
                            key={food.id || food.name}
                            food={food}
                            onRemove={onRemoveMeal}
                            showRemove={true}
                        />
                    ))
                )}
            </div>

            {showModal && (
                <FoodSearchModal
                    onClose={() => setShowModal(false)}
                    onSelect={(food) => {
                        onAddMeal(food);
                        setShowModal(false);
                    }}
                />
            )}
        </div>
    );
}

