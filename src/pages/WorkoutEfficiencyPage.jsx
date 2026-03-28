// src/pages/WorkoutEfficiencyPage.jsx
import React, { useState, useEffect } from "react";
import WorkoutEfficiency from "../components/Progress/WorkoutEfficiency";
import "../styles/progress.css";

export default function WorkoutEfficiencyPage() {
    const [history, setHistory] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedWorkout, setSelectedWorkout] = useState(null);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        try {
            const data = JSON.parse(localStorage.getItem("workout_efficiency_history") || "[]");
            setHistory(data.slice(-20).reverse()); // Останні 20
        } catch (error) {
            console.error("Помилка завантаження історії:", error);
        }
    };

    const handleAddRating = () => {
        setSelectedWorkout(null);
        setShowModal(true);
    };

    const handleSave = (data) => {
        loadHistory();
        setShowModal(false);
    };

    const getRecommendation = () => {
        try {
            const rec = JSON.parse(localStorage.getItem("workout_recommendations") || "{}");
            return rec.suggestion || "Продовжуйте в тому ж темпі";
        } catch (error) {
            return "Продовжуйте в тому ж темпі";
        }
    };

    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Оцінка ефективності тренування</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте свої тренування та отримуйте персоналізовані рекомендації
                </p>
            </div>

            <div className="efficiency-container">
                <div className="efficiency-recommendation">
                    <h3>Рекомендація</h3>
                    <p className="recommendation-text">{getRecommendation()}</p>
                </div>

                <button className="efficiency-add-btn" onClick={handleAddRating}>
                    + Додати оцінку тренування
                </button>

                {history.length > 0 && (
                    <div className="efficiency-history">
                        <h3 className="efficiency-history-title">Історія оцінок</h3>
                        <div className="efficiency-history-list">
                            {history.map((item, index) => (
                                <div key={index} className="efficiency-history-item">
                                    <div className="efficiency-item-date">
                                        {new Date(item.date).toLocaleDateString('uk-UA')}
                                    </div>
                                    <div className="efficiency-item-rating">
                                        {"⭐".repeat(item.rating)}
                                    </div>
                                    <div className="efficiency-item-details">
                                        <span>Втома: {item.fatigue}/5</span>
                                        <span>Настрій: {item.mood}</span>
                                    </div>
                                    {item.comment && (
                                        <div className="efficiency-item-comment">{item.comment}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showModal && (
                <WorkoutEfficiency
                    workoutId={selectedWorkout}
                    onClose={() => setShowModal(false)}
                    onSave={handleSave}
                />
            )}
        </main>
    );
}

