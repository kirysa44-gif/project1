// src/components/Progress/WorkoutEfficiency.jsx
import React, { useState, useEffect } from "react";
import { saveWorkoutEfficiency } from "../../services/progress";
import "../../styles/progress.css";

export default function WorkoutEfficiency({ workoutId, onClose, onSave }) {
    const [rating, setRating] = useState(3);
    const [fatigue, setFatigue] = useState(3);
    const [mood, setMood] = useState("😊");
    const [comment, setComment] = useState("");

    const handleSave = () => {
        const data = {
            workoutId,
            rating,
            fatigue,
            mood,
            comment,
            date: new Date().toISOString()
        };
        
        saveWorkoutEfficiency(data);
        if (onSave) onSave(data);
        if (onClose) onClose();
    };

    return (
        <div className="efficiency-modal-overlay" onClick={onClose}>
            <div className="efficiency-modal" onClick={(e) => e.stopPropagation()}>
                <div className="efficiency-modal-header">
                    <h2 className="efficiency-modal-title">Оцінка тренування</h2>
                    <button className="efficiency-modal-close" onClick={onClose}>×</button>
                </div>

                <div className="efficiency-modal-content">
                    <div className="efficiency-section">
                        <label className="efficiency-label">Загальна оцінка</label>
                        <div className="rating-stars">
                            {[1, 2, 3, 4, 5].map(star => (
                                <button
                                    key={star}
                                    className={`star-btn ${star <= rating ? "active" : ""}`}
                                    onClick={() => setRating(star)}
                                >
                                    ⭐
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="efficiency-section">
                        <label className="efficiency-label">Рівень втоми</label>
                        <div className="slider-container">
                            <input
                                type="range"
                                min="1"
                                max="5"
                                value={fatigue}
                                onChange={(e) => setFatigue(parseInt(e.target.value))}
                                className="efficiency-slider"
                            />
                            <div className="slider-labels">
                                <span>Легко</span>
                                <span>Важко</span>
                            </div>
                            <div className="slider-value">{fatigue}/5</div>
                        </div>
                    </div>

                    <div className="efficiency-section">
                        <label className="efficiency-label">Настрій</label>
                        <div className="mood-selector">
                            {["😊", "😐", "😔", "😴", "🔥"].map(emoji => (
                                <button
                                    key={emoji}
                                    className={`mood-option ${mood === emoji ? "active" : ""}`}
                                    onClick={() => setMood(emoji)}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="efficiency-section">
                        <label className="efficiency-label">Коментар</label>
                        <textarea
                            className="efficiency-comment"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Додайте коментар про тренування..."
                            rows="4"
                        />
                    </div>
                </div>

                <div className="efficiency-modal-footer">
                    <button className="efficiency-btn secondary" onClick={onClose}>
                        Скасувати
                    </button>
                    <button className="efficiency-btn primary" onClick={handleSave}>
                        Зберегти
                    </button>
                </div>
            </div>
        </div>
    );
}
