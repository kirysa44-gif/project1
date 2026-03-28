// src/components/Progress/WaterTracker.jsx
import React, { useState, useEffect } from "react";
import { calculateWaterGoal, getWaterData, saveWaterData, getWaterHistory } from "../../services/progress";
import "../../styles/progress.css";
import "../../styles/water-enhanced.css";

export default function WaterTracker() {
    const [user, setUser] = useState(null);
    const [waterGoal, setWaterGoal] = useState(2100);
    const [currentAmount, setCurrentAmount] = useState(0);
    const [customGoal, setCustomGoal] = useState(null);
    const [history, setHistory] = useState([]);
    const [isCelebrating, setIsCelebrating] = useState(false);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("userData") || "{}");
        setUser(stored);
        
        const goal = calculateWaterGoal(stored.weight || 70, customGoal);
        setWaterGoal(goal);
        
        const today = new Date().toISOString().split('T')[0];
        const amount = getWaterData(today);
        setCurrentAmount(amount);
        
        loadHistory();
    }, [customGoal]);

    const loadHistory = () => {
        const data = getWaterHistory(7);
        setHistory(data);
    };

    const handleAddWater = (amount) => {
        const newAmount = currentAmount + amount;
        setCurrentAmount(newAmount);
        
        const today = new Date().toISOString().split('T')[0];
        saveWaterData(today, newAmount);
        loadHistory();

        // Святкова анімація при досягненні цілі
        if (newAmount >= waterGoal && currentAmount < waterGoal) {
            setIsCelebrating(true);
            setTimeout(() => setIsCelebrating(false), 2000);
        }
    };

    const handleReset = () => {
        setCurrentAmount(0);
        const today = new Date().toISOString().split('T')[0];
        saveWaterData(today, 0);
        loadHistory();
    };

    const progress = waterGoal > 0 ? Math.min((currentAmount / waterGoal) * 100, 100) : 0;
    const remaining = Math.max(0, waterGoal - currentAmount);

    return (
        <div className="water-tracker-container">
            <div className="water-tracker-header">
                <h2 className="water-tracker-title">Трекер гідратації</h2>
                <div className="water-goal-settings">
                    <input
                        type="number"
                        className="water-goal-input"
                        value={customGoal || waterGoal}
                        onChange={(e) => {
                            const value = parseInt(e.target.value) || null;
                            setCustomGoal(value);
                            if (value) {
                                setWaterGoal(value);
                                localStorage.setItem("water_custom_goal", value.toString());
                            } else {
                                const goal = calculateWaterGoal(user?.weight || 70);
                                setWaterGoal(goal);
                                localStorage.removeItem("water_custom_goal");
                            }
                        }}
                        placeholder="Ціль (мл)"
                    />
                    <span className="water-goal-hint">мл</span>
                </div>
            </div>

            <div className="water-visual">
                <div className={`water-bottle-container ${isCelebrating ? "celebrating" : ""}`}>
                    <div className="water-bottle">
                        <div className="water-bottle-top"></div>
                        <div className="water-bottle-body">
                            <div 
                                className="water-fill"
                                style={{ height: `${progress}%` }}
                            >
                                <div className="water-fill-wave"></div>
                            </div>
                            <div className="water-bottle-label">
                                <span className="water-fill-amount">{currentAmount}</span>
                                <span className="water-fill-goal">/ {waterGoal} мл</span>
                            </div>
                        </div>
                    </div>
                    {isCelebrating && (
                        <div className="water-celebration">
                            <span className="celebration-emoji">🎉</span>
                            <span className="celebration-text">Мета досягнута!</span>
                        </div>
                    )}
                </div>
                <div className="water-stats">
                    <div className="water-stat">
                        <span className="water-stat-label">Випито</span>
                        <span className="water-stat-value">{currentAmount} мл</span>
                    </div>
                    <div className="water-stat">
                        <span className="water-stat-label">Залишилось</span>
                        <span className="water-stat-value">{remaining} мл</span>
                    </div>
                    <div className="water-stat">
                        <span className="water-stat-label">Прогрес</span>
                        <span className="water-stat-value">{Math.round(progress)}%</span>
                    </div>
                </div>
            </div>

            <div className="water-progress-bar-container">
                <div className="water-progress-bar">
                    <div 
                        className="water-progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <div className="water-progress-text">
                    {currentAmount} / {waterGoal} мл
                </div>
            </div>

            <div className="water-buttons-grid">
                <button className="water-btn" onClick={() => handleAddWater(250)}>
                    +250 мл
                </button>
                <button className="water-btn" onClick={() => handleAddWater(500)}>
                    +500 мл
                </button>
                <button className="water-btn" onClick={() => handleAddWater(250)}>
                    +1 склянка
                </button>
                <button className="water-btn reset" onClick={handleReset}>
                    Скинути
                </button>
                <button 
                    className="water-btn change-goal" 
                    onClick={() => {
                        const newGoal = prompt("Введіть нову мету (в мл):", waterGoal);
                        if (newGoal && !isNaN(newGoal) && parseInt(newGoal) > 0) {
                            const goal = parseInt(newGoal);
                            setCustomGoal(goal);
                            setWaterGoal(goal);
                            localStorage.setItem("water_custom_goal", goal.toString());
                        }
                    }}
                >
                    Змінити мету
                </button>
            </div>

            <div className="water-history">
                <h3 className="water-history-title">Останні 7 днів</h3>
                <div className="water-history-chart">
                    {history.map((day, index) => {
                        const dayProgress = waterGoal > 0 ? (day.amount / waterGoal) * 100 : 0;
                        const date = new Date(day.date);
                        return (
                            <div key={index} className="water-history-item">
                                <div className="water-history-bar-wrapper">
                                    <div 
                                        className="water-history-bar"
                                        style={{ height: `${Math.min(dayProgress, 100)}%` }}
                                    ></div>
                                </div>
                                <span className="water-history-label">
                                    {date.toLocaleDateString('uk-UA', { weekday: 'short' })}
                                </span>
                                <span className="water-history-amount">{day.amount} мл</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

