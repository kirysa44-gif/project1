// src/components/Progress/DayModal.jsx
import React, { useState, useEffect } from "react";
import { getActivityData, saveActivityData, getWaterData, saveWaterData, calculateWaterGoal } from "../../services/progress";
import { addXp } from "../../services/xp";
import "../../styles/progress.css";
import "../../styles/day-modal-enhanced.css";

export default function DayModal({ date, onClose, onUpdate }) {
    const [activityData, setActivityData] = useState({
        hasWorkout: false,
        hasRecovery: false,
        hasPartialWorkout: false,
        waterAmount: 0,
        mood: null,
        notes: "",
        xp: 0
    });
    const [waterGoal, setWaterGoal] = useState(2100);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("userData") || "{}");
        setUser(stored);
        const goal = calculateWaterGoal(stored.weight || 70);
        setWaterGoal(goal);

        const dateStr = date.toISOString().split('T')[0];
        const data = getActivityData(dateStr);
        const water = getWaterData(dateStr);
        
        // Розрахунок XP за день
        let dayXp = 0;
        if (data.hasWorkout) dayXp += 20;
        if (data.hasRecovery) dayXp += 10;
        if (water >= goal) dayXp += 10;
        
        setActivityData({ ...data, waterAmount: water, xp: dayXp });
    }, [date]);

    const handleSave = () => {
        const dateStr = date.toISOString().split('T')[0];
        const { waterAmount, xp, ...activity } = activityData;
        
        saveActivityData(dateStr, activity);
        saveWaterData(dateStr, waterAmount);
        
        // Додаємо XP за активності
        if (xp > 0) {
            addXp(xp, `Активність за ${dateStr}`);
        }
        
        if (onUpdate) onUpdate();
        onClose();
    };

    const handleWaterAdd = (amount) => {
        setActivityData(prev => {
            const newAmount = prev.waterAmount + amount;
            let newXp = prev.xp;
            if (newAmount >= waterGoal && prev.waterAmount < waterGoal) {
                newXp += 10; // XP за досягнення мети води
            }
            return {
                ...prev,
                waterAmount: newAmount,
                xp: newXp
            };
        });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('uk-UA', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    const getActivityType = () => {
        if (activityData.hasWorkout) return { icon: "🏋️‍♂️", text: "Тренування" };
        if (activityData.hasRecovery) return { icon: "🧘", text: "Відновлення" };
        if (activityData.hasPartialWorkout) return { icon: "🟨", text: "Часткове тренування" };
        return { icon: "❌", text: "Без активності" };
    };

    const activityType = getActivityType();
    const waterProgress = waterGoal > 0 ? Math.min((activityData.waterAmount / waterGoal) * 100, 100) : 0;
    const waterDrops = Math.floor((activityData.waterAmount / waterGoal) * 8); // 8 крапель для повної склянки

    return (
        <div className="day-modal-overlay" onClick={onClose}>
            <div className="day-modal" onClick={(e) => e.stopPropagation()}>
                <div className="day-modal-header">
                    <h2 className="day-modal-title">Звіт за {formatDate(date)}</h2>
                    <button className="day-modal-close" onClick={onClose}>✖️</button>
                </div>

                <div className="day-modal-content">
                    {/* Тип активності */}
                    <div className="day-modal-section">
                        <h3 className="day-modal-section-title">Тип активності</h3>
                        <div className="day-modal-activity-type">
                            <span className="activity-type-icon">{activityType.icon}</span>
                            <span className="activity-type-text">{activityType.text}</span>
                        </div>
                        <div className="day-modal-options">
                            <label className="day-modal-checkbox">
                                <input
                                    type="checkbox"
                                    checked={activityData.hasWorkout}
                                    onChange={(e) => setActivityData(prev => ({
                                        ...prev,
                                        hasWorkout: e.target.checked,
                                        hasPartialWorkout: e.target.checked ? false : prev.hasPartialWorkout,
                                        xp: e.target.checked ? prev.xp + 20 : Math.max(0, prev.xp - 20)
                                    }))}
                                />
                                <span>🏋️‍♂️ Тренування</span>
                            </label>

                            <label className="day-modal-checkbox">
                                <input
                                    type="checkbox"
                                    checked={activityData.hasRecovery}
                                    onChange={(e) => setActivityData(prev => ({
                                        ...prev,
                                        hasRecovery: e.target.checked,
                                        xp: e.target.checked ? prev.xp + 10 : Math.max(0, prev.xp - 10)
                                    }))}
                                />
                                <span>🧘 Відновлення</span>
                            </label>

                            <label className="day-modal-checkbox">
                                <input
                                    type="checkbox"
                                    checked={activityData.hasPartialWorkout}
                                    onChange={(e) => setActivityData(prev => ({
                                        ...prev,
                                        hasPartialWorkout: e.target.checked,
                                        hasWorkout: e.target.checked ? false : prev.hasWorkout,
                                        xp: e.target.checked ? prev.xp + 10 : Math.max(0, prev.xp - 10)
                                    }))}
                                />
                                <span>🟨 Часткове тренування</span>
                            </label>
                        </div>
                    </div>

                    {/* Прогрес по воді */}
                    <div className="day-modal-section">
                        <h3 className="day-modal-section-title">Прогрес по воді</h3>
                        <div className="day-modal-water-progress">
                            <div className="water-drops-display">
                                {Array.from({ length: 8 }).map((_, i) => (
                                    <span 
                                        key={i} 
                                        className={`water-drop ${i < waterDrops ? "filled" : ""}`}
                                    >
                                        💧
                                    </span>
                                ))}
                            </div>
                            <div className="water-amount-display">
                                <span className="water-amount">{activityData.waterAmount}</span>
                                <span className="water-separator">/</span>
                                <span className="water-goal">{waterGoal} мл</span>
                            </div>
                            <div className="water-progress-bar-mini">
                                <div 
                                    className="water-progress-fill-mini"
                                    style={{ width: `${waterProgress}%` }}
                                ></div>
                            </div>
                            <div className="water-buttons">
                                <button onClick={() => handleWaterAdd(250)}>+250 мл</button>
                                <button onClick={() => handleWaterAdd(500)}>+500 мл</button>
                                <button onClick={() => handleWaterAdd(250)}>+1 склянка</button>
                            </div>
                        </div>
                    </div>

                    {/* Настрій */}
                    <div className="day-modal-section">
                        <h3 className="day-modal-section-title">Настрій</h3>
                        <div className="day-modal-mood">
                            {[
                                { emoji: "😄", label: "Чудово" },
                                { emoji: "🙂", label: "Добре" },
                                { emoji: "😐", label: "Нормально" },
                                { emoji: "😕", label: "Погано" },
                                { emoji: "😞", label: "Дуже погано" }
                            ].map(mood => (
                                <button
                                    key={mood.emoji}
                                    className={`mood-btn ${activityData.mood === mood.emoji ? "active" : ""}`}
                                    onClick={() => setActivityData(prev => ({ ...prev, mood: mood.emoji }))}
                                    title={mood.label}
                                >
                                    {mood.emoji}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Опис дня */}
                    <div className="day-modal-section">
                        <h3 className="day-modal-section-title">Опис дня (опціонально)</h3>
                        <textarea
                            className="day-modal-notes"
                            value={activityData.notes}
                            onChange={(e) => setActivityData(prev => ({ ...prev, notes: e.target.value }))}
                            placeholder="Додайте опис дня..."
                            rows="3"
                        />
                    </div>

                    {/* Отримано XP */}
                    <div className="day-modal-section">
                        <div className="day-modal-xp">
                            <span className="xp-label">Отримано XP:</span>
                            <span className="xp-value">+{activityData.xp} XP</span>
                        </div>
                    </div>
                </div>

                <div className="day-modal-footer">
                    <button className="day-modal-btn secondary" onClick={onClose}>
                        ✖️ Закрити
                    </button>
                    {activityData.hasWorkout && (
                        <button 
                            className="day-modal-btn repeat"
                            onClick={() => {
                                // Логіка повторення тренування
                                alert("Функція повторення тренування в розробці");
                            }}
                        >
                            🔁 Повторити тренування
                        </button>
                    )}
                    <button className="day-modal-btn primary" onClick={handleSave}>
                        Зберегти
                    </button>
                </div>
            </div>
        </div>
    );
}

