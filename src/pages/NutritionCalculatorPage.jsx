// src/pages/NutritionCalculatorPage.jsx - Калорійний калькулятор
import React, { useState, useEffect } from "react";
import { calculateTDEE, calculateMacros } from "../services/nutrition";
import "../styles/nutrition.css";

export default function NutritionCalculatorPage() {
    const [userData, setUserData] = useState({
        age: "",
        gender: "Чоловік",
        height: "",
        weight: "",
        activityLevel: "moderate",
        goal: "maintain"
    });

    const [macros, setMacros] = useState({
        proteinPercent: 30,
        fatPercent: 30,
        carbsPercent: 40
    });

    const [results, setResults] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        setUser(stored);
        
        if (stored.age) setUserData(prev => ({ ...prev, age: stored.age }));
        if (stored.height) setUserData(prev => ({ ...prev, height: stored.height }));
        if (stored.weight) setUserData(prev => ({ ...prev, weight: stored.weight }));
        if (stored.gender) setUserData(prev => ({ ...prev, gender: stored.gender }));
        if (stored.goal) {
            const goalMap = {
                "lose_weight": "lose",
                "gain_muscle": "gain",
                "keep_fit": "maintain"
            };
            setUserData(prev => ({ ...prev, goal: goalMap[stored.goal] || "maintain" }));
        }
    }, []);

    const handleCalculate = () => {
        if (!userData.age || !userData.height || !userData.weight) {
            alert("Будь ласка, заповніть всі обов'язкові поля");
            return;
        }

        const tdeeResult = calculateTDEE({
            ...userData,
            goal: userData.goal === "lose" ? "lose_weight" : 
                  userData.goal === "gain" ? "gain_muscle" : "maintain"
        });

        const macrosResult = calculateMacros(
            tdeeResult.targetCalories,
            macros.proteinPercent,
            macros.fatPercent,
            macros.carbsPercent
        );

        setResults({
            ...tdeeResult,
            macros: macrosResult
        });

        // Зберігаємо результати
        localStorage.setItem("nutrition_targets", JSON.stringify({
            calories: tdeeResult.targetCalories,
            ...macrosResult
        }));
    };

    const handleMacroChange = (type, value) => {
        const newMacros = { ...macros, [type]: parseInt(value) };
        const total = newMacros.proteinPercent + newMacros.fatPercent + newMacros.carbsPercent;
        
        if (total <= 100) {
            setMacros(newMacros);
        }
    };

    return (
        <main className="nutrition-page">
            <div className="nutrition-page-header">
                <h1 className="nutrition-page-title">Калорійний калькулятор</h1>
                <p className="nutrition-page-subtitle">
                    Розрахуйте вашу добову норму калорій та БЖВ
                </p>
            </div>

            <div className="calculator-container">
                <div className="calculator-form-card">
                    <h2 className="calculator-form-title">Ваші параметри</h2>
                    
                    <div className="calculator-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Вік</label>
                                <input
                                    type="number"
                                    value={userData.age}
                                    onChange={(e) => setUserData({ ...userData, age: e.target.value })}
                                    placeholder="25"
                                />
                            </div>

                            <div className="form-group">
                                <label>Стать</label>
                                <select
                                    value={userData.gender}
                                    onChange={(e) => setUserData({ ...userData, gender: e.target.value })}
                                >
                                    <option value="Чоловік">Чоловік</option>
                                    <option value="Жінка">Жінка</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Зріст (см)</label>
                                <input
                                    type="number"
                                    value={userData.height}
                                    onChange={(e) => setUserData({ ...userData, height: e.target.value })}
                                    placeholder="175"
                                />
                            </div>

                            <div className="form-group">
                                <label>Вага (кг)</label>
                                <input
                                    type="number"
                                    value={userData.weight}
                                    onChange={(e) => setUserData({ ...userData, weight: e.target.value })}
                                    placeholder="70"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Рівень активності</label>
                            <select
                                value={userData.activityLevel}
                                onChange={(e) => setUserData({ ...userData, activityLevel: e.target.value })}
                            >
                                <option value="sedentary">Мінімальна (сидяча робота)</option>
                                <option value="light">Легка (1-3 тренування/тиждень)</option>
                                <option value="moderate">Помірна (3-5 тренувань/тиждень)</option>
                                <option value="active">Висока (6-7 тренувань/тиждень)</option>
                                <option value="veryActive">Дуже висока (професійний спорт)</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Ціль</label>
                            <select
                                value={userData.goal}
                                onChange={(e) => setUserData({ ...userData, goal: e.target.value })}
                            >
                                <option value="lose">Схуднення</option>
                                <option value="maintain">Підтримка ваги</option>
                                <option value="gain">Набір маси</option>
                            </select>
                        </div>

                        <div className="calculator-macros-settings">
                            <h3>Пропорції БЖВ (%)</h3>
                            <div className="macros-inputs">
                                <div className="macro-input-group">
                                    <label>Білки</label>
                                    <input
                                        type="number"
                                        value={macros.proteinPercent}
                                        onChange={(e) => handleMacroChange("proteinPercent", e.target.value)}
                                        min="0"
                                        max="100"
                                    />
                                </div>
                                <div className="macro-input-group">
                                    <label>Жири</label>
                                    <input
                                        type="number"
                                        value={macros.fatPercent}
                                        onChange={(e) => handleMacroChange("fatPercent", e.target.value)}
                                        min="0"
                                        max="100"
                                    />
                                </div>
                                <div className="macro-input-group">
                                    <label>Вуглеводи</label>
                                    <input
                                        type="number"
                                        value={macros.carbsPercent}
                                        onChange={(e) => handleMacroChange("carbsPercent", e.target.value)}
                                        min="0"
                                        max="100"
                                    />
                                </div>
                            </div>
                            <div className="macros-total">
                                Загалом: {macros.proteinPercent + macros.fatPercent + macros.carbsPercent}%
                            </div>
                        </div>

                        <button className="calculator-btn" onClick={handleCalculate}>
                            Розрахувати
                        </button>
                    </div>
                </div>

                {results && (
                    <div className="calculator-results-card">
                        <h2 className="calculator-results-title">Результати</h2>
                        
                        <div className="results-grid">
                            <div className="result-item">
                                <span className="result-label">BMR</span>
                                <span className="result-value">{results.bmr} ккал</span>
                                <span className="result-hint">Базальний метаболізм</span>
                            </div>

                            <div className="result-item">
                                <span className="result-label">TDEE</span>
                                <span className="result-value">{results.tdee} ккал</span>
                                <span className="result-hint">Добова норма</span>
                            </div>

                            <div className="result-item highlight">
                                <span className="result-label">Цільові калорії</span>
                                <span className="result-value">{results.targetCalories} ккал</span>
                                <span className="result-hint">
                                    {results.goal === "lose_weight" && "Для схуднення"}
                                    {results.goal === "gain_muscle" && "Для набору маси"}
                                    {results.goal === "maintain" && "Для підтримки"}
                                </span>
                            </div>
                        </div>

                        <div className="results-macros">
                            <h3>Рекомендовані БЖВ</h3>
                            <div className="macros-breakdown">
                                <div className="macro-breakdown-item">
                                    <div className="macro-breakdown-header">
                                        <span>Білки</span>
                                        <span>{results.macros.protein}г</span>
                                    </div>
                                    <div className="macro-breakdown-bar">
                                        <div 
                                            className="macro-breakdown-fill protein"
                                            style={{ width: `${macros.proteinPercent}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="macro-breakdown-item">
                                    <div className="macro-breakdown-header">
                                        <span>Жири</span>
                                        <span>{results.macros.fat}г</span>
                                    </div>
                                    <div className="macro-breakdown-bar">
                                        <div 
                                            className="macro-breakdown-fill fat"
                                            style={{ width: `${macros.fatPercent}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="macro-breakdown-item">
                                    <div className="macro-breakdown-header">
                                        <span>Вуглеводи</span>
                                        <span>{results.macros.carbs}г</span>
                                    </div>
                                    <div className="macro-breakdown-bar">
                                        <div 
                                            className="macro-breakdown-fill carbs"
                                            style={{ width: `${macros.carbsPercent}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

