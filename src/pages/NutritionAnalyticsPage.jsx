// src/pages/NutritionAnalyticsPage.jsx - Аналітика і прогрес
import React, { useState, useEffect } from "react";
import { getNutritionHistory } from "../services/nutrition";
import "../styles/nutrition.css";

export default function NutritionAnalyticsPage() {
    const [period, setPeriod] = useState("week");
    const [history, setHistory] = useState([]);
    const [targets, setTargets] = useState(null);

    useEffect(() => {
        loadData();
    }, [period]);

    const loadData = () => {
        const days = period === "week" ? 7 : 30;
        const data = getNutritionHistory(days);
        setHistory(data);

        const savedTargets = localStorage.getItem("nutrition_targets");
        if (savedTargets) {
            setTargets(JSON.parse(savedTargets));
        }
    };

    const calculateAverages = () => {
        if (history.length === 0) return null;

        const totals = history.reduce((acc, day) => ({
            calories: acc.calories + (day.totalCalories || 0),
            protein: acc.protein + (day.totalProtein || 0),
            fat: acc.fat + (day.totalFat || 0),
            carbs: acc.carbs + (day.totalCarbs || 0)
        }), { calories: 0, protein: 0, fat: 0, carbs: 0 });

        return {
            calories: Math.round(totals.calories / history.length),
            protein: Math.round(totals.protein / history.length),
            fat: Math.round(totals.fat / history.length),
            carbs: Math.round(totals.carbs / history.length)
        };
    };

    const calculateProgress = (current, target) => {
        if (!target || target === 0) return 0;
        return Math.min(Math.round((current / target) * 100), 100);
    };

    const averages = calculateAverages();

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Аналітика і прогрес</h1>
                <div className="analytics-period-selector">
                    <button
                        className={`period-btn ${period === "week" ? "active" : ""}`}
                        onClick={() => setPeriod("week")}
                    >
                        Тиждень
                    </button>
                    <button
                        className={`period-btn ${period === "month" ? "active" : ""}`}
                        onClick={() => setPeriod("month")}
                    >
                        Місяць
                    </button>
                </div>
            </div>

            {averages && (
                <>
                    <div className="analytics-summary">
                        <div className="analytics-summary-card">
                            <span className="analytics-summary-label">Середні калорії</span>
                            <span className="analytics-summary-value">{averages.calories}</span>
                            {targets && (
                                <div className="analytics-progress-bar">
                                    <div 
                                        className="analytics-progress-fill"
                                        style={{ width: `${calculateProgress(averages.calories, targets.calories)}%` }}
                                    ></div>
                                </div>
                            )}
                        </div>

                        <div className="analytics-summary-card">
                            <span className="analytics-summary-label">Середні білки</span>
                            <span className="analytics-summary-value">{averages.protein}г</span>
                            {targets && (
                                <div className="analytics-progress-bar">
                                    <div 
                                        className="analytics-progress-fill"
                                        style={{ width: `${calculateProgress(averages.protein, targets.protein)}%` }}
                                    ></div>
                                </div>
                            )}
                        </div>

                        <div className="analytics-summary-card">
                            <span className="analytics-summary-label">Середні жири</span>
                            <span className="analytics-summary-value">{averages.fat}г</span>
                            {targets && (
                                <div className="analytics-progress-bar">
                                    <div 
                                        className="analytics-progress-fill"
                                        style={{ width: `${calculateProgress(averages.fat, targets.fat)}%` }}
                                    ></div>
                                </div>
                            )}
                        </div>

                        <div className="analytics-summary-card">
                            <span className="analytics-summary-label">Середні вуглеводи</span>
                            <span className="analytics-summary-value">{averages.carbs}г</span>
                            {targets && (
                                <div className="analytics-progress-bar">
                                    <div 
                                        className="analytics-progress-fill"
                                        style={{ width: `${calculateProgress(averages.carbs, targets.carbs)}%` }}
                                    ></div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="analytics-chart-container">
                        <h2 className="analytics-chart-title">Графік калорій за період</h2>
                        <div className="analytics-chart">
                            {history.map((day, index) => {
                                const maxCalories = Math.max(...history.map(d => d.totalCalories || 0), 1);
                                const height = ((day.totalCalories || 0) / maxCalories) * 100;
                                
                                return (
                                    <div key={index} className="chart-bar-wrapper">
                                        <div 
                                            className="chart-bar"
                                            style={{ height: `${height}%` }}
                                            title={`${day.date}: ${day.totalCalories || 0} ккал`}
                                        >
                                            <span className="chart-bar-value">{day.totalCalories || 0}</span>
                                        </div>
                                        <span className="chart-bar-label">
                                            {new Date(day.date).toLocaleDateString('uk-UA', { weekday: 'short' })}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="analytics-macros-chart">
                        <h2 className="analytics-chart-title">Розподіл БЖВ</h2>
                        <div className="macros-chart-grid">
                            <div className="macro-chart-item">
                                <div className="macro-chart-header">
                                    <span>Білки</span>
                                    <span>{averages.protein}г</span>
                                </div>
                                <div className="macro-chart-bar">
                                    <div 
                                        className="macro-chart-fill protein"
                                        style={{ 
                                            width: `${(averages.protein / (averages.protein + averages.fat + averages.carbs)) * 100}%` 
                                        }}
                                    ></div>
                                </div>
                            </div>

                            <div className="macro-chart-item">
                                <div className="macro-chart-header">
                                    <span>Жири</span>
                                    <span>{averages.fat}г</span>
                                </div>
                                <div className="macro-chart-bar">
                                    <div 
                                        className="macro-chart-fill fat"
                                        style={{ 
                                            width: `${(averages.fat / (averages.protein + averages.fat + averages.carbs)) * 100}%` 
                                        }}
                                    ></div>
                                </div>
                            </div>

                            <div className="macro-chart-item">
                                <div className="macro-chart-header">
                                    <span>Вуглеводи</span>
                                    <span>{averages.carbs}г</span>
                                </div>
                                <div className="macro-chart-bar">
                                    <div 
                                        className="macro-chart-fill carbs"
                                        style={{ 
                                            width: `${(averages.carbs / (averages.protein + averages.fat + averages.carbs)) * 100}%` 
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {!averages && (
                <div className="analytics-empty">
                    <p>Поки що немає даних для аналітики</p>
                    <p className="analytics-empty-hint">
                        Додайте продукти в розділі "Мій раціон" для відстеження прогресу
                    </p>
                </div>
            )}
        </main>
    );
}

