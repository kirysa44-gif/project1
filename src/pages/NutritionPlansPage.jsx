// src/pages/NutritionPlansPage.jsx - Плани харчування
import React, { useState } from "react";
import { foodsDatabase } from "../data/foods";
import "../styles/nutrition.css";

export default function NutritionPlansPage() {
    const [selectedGoal, setSelectedGoal] = useState("maintain");
    const [weeklyPlan, setWeeklyPlan] = useState(null);
    const [shoppingList, setShoppingList] = useState([]);
    const [showShoppingList, setShowShoppingList] = useState(false);

    const goals = [
        { value: "lose", label: "🥗 Схуднення", description: "Дефіцит калорій для зниження ваги" },
        { value: "maintain", label: "🍽️ Підтримка ваги", description: "Збалансоване харчування" },
        { value: "gain", label: "🥩 Набір маси", description: "Профіцит калорій для набору м'язів" }
    ];

    const daysOfWeek = [
        "Понеділок", "Вівторок", "Середа", "Четвер", 
        "П'ятниця", "Субота", "Неділя"
    ];

    const generateWeeklyPlan = () => {
        const plan = {};
        const ingredients = new Set();

        daysOfWeek.forEach(day => {
            plan[day] = {
                breakfast: getRandomFood("breakfast"),
                lunch: getRandomFood("lunch"),
                dinner: getRandomFood("dinner"),
                snack: getRandomFood("snack")
            };

            // Додаємо інгредієнти (симуляція)
            ingredients.add("Куряче філе");
            ingredients.add("Рис");
            ingredients.add("Овочі (мікс)");
            ingredients.add("Яйця");
            ingredients.add("Творог");
            ingredients.add("Грецький йогурт");
            ingredients.add("Фрукти");
            ingredients.add("Горіхи");
        });

        setWeeklyPlan(plan);
        setShoppingList(Array.from(ingredients).map(ing => ({ name: ing, bought: false })));
    };

    const getRandomFood = (category) => {
        const categoryFoods = foodsDatabase.filter(f => f.category === category);
        return categoryFoods[Math.floor(Math.random() * categoryFoods.length)];
    };

    const changeMeal = (day, mealType) => {
        const newMeal = getRandomFood(mealType === "breakfast" ? "breakfast" : 
                                      mealType === "lunch" ? "lunch" :
                                      mealType === "dinner" ? "dinner" : "snack");
        
        setWeeklyPlan(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                [mealType]: newMeal
            }
        }));
    };

    const toggleShoppingItem = (index, e) => {
        e?.stopPropagation(); // Запобігаємо подвійному виклику
        setShoppingList(prev => prev.map((item, i) => 
            i === index ? { ...item, bought: !item.bought } : item
        ));
    };

    const calculateDayCalories = (day) => {
        if (!weeklyPlan || !weeklyPlan[day]) return 0;
        const meals = weeklyPlan[day];
        return (meals.breakfast?.calories || 0) +
               (meals.lunch?.calories || 0) +
               (meals.dinner?.calories || 0) +
               (meals.snack?.calories || 0);
    };

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Плани харчування</h1>
                <p className="nutrition-page-subtitle">
                    Генеруйте тижневий план харчування під вашу ціль
                </p>
            </div>

            <div className="plans-goal-selector">
                {goals.map(goal => (
                    <button
                        key={goal.value}
                        className={`goal-card ${selectedGoal === goal.value ? "active" : ""}`}
                        onClick={() => setSelectedGoal(goal.value)}
                    >
                        <div className="goal-card-icon">{goal.label.split(" ")[0]}</div>
                        <div className="goal-card-content">
                            <h3 className="goal-card-title">{goal.label.split(" ").slice(1).join(" ")}</h3>
                            <p className="goal-card-description">{goal.description}</p>
                        </div>
                    </button>
                ))}
            </div>

            <div className="plans-actions">
                <button className="plans-generate-btn" onClick={generateWeeklyPlan}>
                    Генерувати план на тиждень
                </button>
                {weeklyPlan && (
                    <button 
                        className="plans-shopping-btn"
                        onClick={() => setShowShoppingList(true)}
                    >
                        📋 Список покупок
                    </button>
                )}
            </div>

            {weeklyPlan && (
                <div className="weekly-plan-grid">
                    {daysOfWeek.map(day => (
                        <div key={day} className="day-plan-card">
                            <h3 className="day-plan-title">{day}</h3>
                            <div className="day-plan-calories">
                                {calculateDayCalories(day)} ккал
                            </div>

                            <div className="day-plan-meals">
                                <div className="day-meal-item">
                                    <span className="day-meal-label">🌅 Сніданок</span>
                                    <div className="day-meal-content">
                                        <span>{weeklyPlan[day].breakfast?.name}</span>
                                        <button 
                                            className="day-meal-change-btn"
                                            onClick={() => changeMeal(day, "breakfast")}
                                        >
                                            Змінити
                                        </button>
                                    </div>
                                </div>

                                <div className="day-meal-item">
                                    <span className="day-meal-label">☀️ Обід</span>
                                    <div className="day-meal-content">
                                        <span>{weeklyPlan[day].lunch?.name}</span>
                                        <button 
                                            className="day-meal-change-btn"
                                            onClick={() => changeMeal(day, "lunch")}
                                        >
                                            Змінити
                                        </button>
                                    </div>
                                </div>

                                <div className="day-meal-item">
                                    <span className="day-meal-label">🌙 Вечеря</span>
                                    <div className="day-meal-content">
                                        <span>{weeklyPlan[day].dinner?.name}</span>
                                        <button 
                                            className="day-meal-change-btn"
                                            onClick={() => changeMeal(day, "dinner")}
                                        >
                                            Змінити
                                        </button>
                                    </div>
                                </div>

                                <div className="day-meal-item">
                                    <span className="day-meal-label">🍎 Перекус</span>
                                    <div className="day-meal-content">
                                        <span>{weeklyPlan[day].snack?.name}</span>
                                        <button 
                                            className="day-meal-change-btn"
                                            onClick={() => changeMeal(day, "snack")}
                                        >
                                            Змінити
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showShoppingList && (
                <div className="shopping-modal-overlay" onClick={() => setShowShoppingList(false)}>
                    <div className="shopping-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="shopping-modal-header">
                            <h2 className="shopping-modal-title">Список покупок</h2>
                            <button 
                                className="shopping-modal-close"
                                onClick={() => setShowShoppingList(false)}
                            >
                                ×
                            </button>
                        </div>
                        <div className="shopping-modal-list">
                            {shoppingList.map((item, index) => (
                                <label 
                                    key={`shopping-item-${index}-${item.name}`}
                                    className={`shopping-item ${item.bought ? "bought" : ""}`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={item.bought}
                                        onChange={(e) => toggleShoppingItem(index, e)}
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <span>{item.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

