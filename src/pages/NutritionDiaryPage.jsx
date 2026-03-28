// src/pages/NutritionDiaryPage.jsx - Мій раціон (щоденник харчування)
import React, { useState, useEffect } from "react";
import MealSection from "../components/Nutrition/MealSection";
import { getNutritionByDate, saveNutritionByDate } from "../services/nutrition";
import "../styles/nutrition.css";

export default function NutritionDiaryPage() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [meals, setMeals] = useState({
        breakfast: [],
        lunch: [],
        dinner: [],
        snack: []
    });
    const [totals, setTotals] = useState({
        totalCalories: 0,
        totalProtein: 0,
        totalFat: 0,
        totalCarbs: 0
    });

    useEffect(() => {
        loadNutritionData();
    }, [selectedDate]);

    const loadNutritionData = () => {
        const data = getNutritionByDate(selectedDate);
        setMeals({
            breakfast: data.breakfast || [],
            lunch: data.lunch || [],
            dinner: data.dinner || [],
            snack: data.snack || []
        });
        setTotals({
            totalCalories: data.totalCalories || 0,
            totalProtein: data.totalProtein || 0,
            totalFat: data.totalFat || 0,
            totalCarbs: data.totalCarbs || 0
        });
    };

    const handleAddMeal = (mealType, food) => {
        const newMeal = {
            ...food,
            id: Date.now() + Math.random()
        };
        
        const updatedMeals = {
            ...meals,
            [mealType]: [...meals[mealType], newMeal]
        };
        
        setMeals(updatedMeals);
        saveNutritionData(updatedMeals);
    };

    const handleRemoveMeal = (mealType, mealId) => {
        const updatedMeals = {
            ...meals,
            [mealType]: meals[mealType].filter(meal => meal.id !== mealId)
        };
        
        setMeals(updatedMeals);
        saveNutritionData(updatedMeals);
    };

    const saveNutritionData = (mealsToSave) => {
        const saved = saveNutritionByDate(selectedDate, mealsToSave);
        setTotals({
            totalCalories: saved.totalCalories,
            totalProtein: saved.totalProtein,
            totalFat: saved.totalFat,
            totalCarbs: saved.totalCarbs
        });
    };

    const calculateMealTotals = (mealArray) => {
        return mealArray.reduce((acc, meal) => ({
            calories: acc.calories + (meal.calories || 0),
            protein: acc.protein + (meal.protein || 0),
            fat: acc.fat + (meal.fat || 0),
            carbs: acc.carbs + (meal.carbs || 0)
        }), { calories: 0, protein: 0, fat: 0, carbs: 0 });
    };

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Мій раціон</h1>
                <div className="nutrition-date-selector">
                    <input
                        type="date"
                        className="nutrition-date-input"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                </div>
            </div>

            <div className="nutrition-daily-summary">
                <div className="summary-card">
                    <span className="summary-label">Калорії</span>
                    <span className="summary-value">{totals.totalCalories}</span>
                </div>
                <div className="summary-card">
                    <span className="summary-label">Білки</span>
                    <span className="summary-value">{totals.totalProtein}г</span>
                </div>
                <div className="summary-card">
                    <span className="summary-label">Жири</span>
                    <span className="summary-value">{totals.totalFat}г</span>
                </div>
                <div className="summary-card">
                    <span className="summary-label">Вуглеводи</span>
                    <span className="summary-value">{totals.totalCarbs}г</span>
                </div>
            </div>

            <div className="nutrition-meals">
                <MealSection
                    title="Сніданок"
                    icon="🌅"
                    meals={meals.breakfast}
                    onAddMeal={(food) => handleAddMeal("breakfast", food)}
                    onRemoveMeal={(id) => handleRemoveMeal("breakfast", id)}
                    {...calculateMealTotals(meals.breakfast)}
                />

                <MealSection
                    title="Обід"
                    icon="☀️"
                    meals={meals.lunch}
                    onAddMeal={(food) => handleAddMeal("lunch", food)}
                    onRemoveMeal={(id) => handleRemoveMeal("lunch", id)}
                    {...calculateMealTotals(meals.lunch)}
                />

                <MealSection
                    title="Вечеря"
                    icon="🌙"
                    meals={meals.dinner}
                    onAddMeal={(food) => handleAddMeal("dinner", food)}
                    onRemoveMeal={(id) => handleRemoveMeal("dinner", id)}
                    {...calculateMealTotals(meals.dinner)}
                />

                <MealSection
                    title="Перекуси"
                    icon="🍎"
                    meals={meals.snack}
                    onAddMeal={(food) => handleAddMeal("snack", food)}
                    onRemoveMeal={(id) => handleRemoveMeal("snack", id)}
                    {...calculateMealTotals(meals.snack)}
                />
            </div>
        </main>
    );
}

