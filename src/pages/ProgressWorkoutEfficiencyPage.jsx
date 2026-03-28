// src/pages/ProgressWorkoutEfficiencyPage.jsx
import React, { useState, useEffect } from "react";
import { getWorkoutEfficiencyHistory } from "../services/progress";
import "../styles/progress.css";

export default function ProgressWorkoutEfficiencyPage() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        const data = getWorkoutEfficiencyHistory();
        setHistory(data.slice(-10).reverse()); // Останні 10 оцінок
    };

    const getAverageRating = () => {
        if (history.length === 0) return 0;
        const sum = history.reduce((acc, item) => acc + (item.rating || 0), 0);
        return (sum / history.length).toFixed(1);
    };

    return (
        <main className="progress-page">
            <div className="progress-page-header">
                <h1 className="progress-page-title">Ефективність тренування</h1>
                <p className="progress-page-subtitle">
                    Відстежуйте якість та ефективність ваших тренувань
                </p>
            </div>

            <div className="efficiency-summary">
                <div className="efficiency-summary-card">
                    <span className="summary-label">Середня оцінка</span>
                    <span className="summary-value">{getAverageRating()}</span>
                    <span className="summary-hint">з 5</span>
                </div>
                <div className="efficiency-summary-card">
                    <span className="summary-label">Всього оцінок</span>
                    <span className="summary-value">{history.length}</span>
                </div>
            </div>

            {history.length > 0 ? (
                <div className="efficiency-history">
                    <h3 className="history-title">Історія оцінок</h3>
                    <div className="efficiency-list">
                        {history.map((item, idx) => (
                            <div key={idx} className="efficiency-item">
                                <div className="efficiency-item-header">
                                    <span className="efficiency-date">
                                        {new Date(item.date).toLocaleDateString('uk-UA')}
                                    </span>
                                    <div className="efficiency-rating">
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <span
                                                key={i}
                                                className={`rating-star-small ${i < item.rating ? "filled" : ""}`}
                                            >
                                                ⭐
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="efficiency-details">
                                    <span className="efficiency-mood">{item.mood}</span>
                                    <span className="efficiency-fatigue">Втома: {item.fatigue}/5</span>
                                </div>
                                {item.comment && (
                                    <p className="efficiency-comment-text">{item.comment}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="efficiency-empty">
                    <p>Поки що немає оцінок тренувань</p>
                    <p className="empty-hint">
                        Оцінка з'явиться після завершення тренування
                    </p>
                </div>
            )}
        </main>
    );
}

