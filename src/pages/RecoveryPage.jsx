// src/pages/RecoveryPage.jsx
import React, { useState } from "react";
import "../styles/progress.css";

export default function RecoveryPage() {
    const [selectedActivity, setSelectedActivity] = useState(null);

    const recoveryActivities = [
        {
            id: 1,
            name: "Медитація",
            icon: "🧘",
            description: "5-10 хвилин медитації для розуму",
            duration: "10 хв",
            benefits: ["Зниження стресу", "Покращення сну", "Відновлення енергії"]
        },
        {
            id: 2,
            name: "Розтяжка",
            icon: "🤸",
            description: "Плавна розтяжка для м'язів",
            duration: "15 хв",
            benefits: ["Гнучкість", "Зменшення болю", "Покращення кровообігу"]
        },
        {
            id: 3,
            name: "Йога",
            icon: "🧘‍♀️",
            description: "Легкі асани для відновлення",
            duration: "20 хв",
            benefits: ["Баланс", "Сила", "Внутрішній спокій"]
        },
        {
            id: 4,
            name: "Прогулянка",
            icon: "🚶",
            description: "Спокійна прогулянка на свіжому повітрі",
            duration: "30 хв",
            benefits: ["Кисень", "Рух", "Відпочинок"]
        },
        {
            id: 5,
            name: "Масаж",
            icon: "💆",
            description: "Само-масаж для м'язів",
            duration: "15 хв",
            benefits: ["Розслаблення", "Зменшення напруги", "Відновлення"]
        },
        {
            id: 6,
            name: "Дихальні вправи",
            icon: "🫁",
            description: "Техніки дихання для релаксації",
            duration: "5 хв",
            benefits: ["Калм", "Енергія", "Фокус"]
        }
    ];

    const handleStartActivity = (activity) => {
        setSelectedActivity(activity);
        // Тут можна додати логіку запуску активності
    };

    return (
        <main className="recovery-page">
            <div className="recovery-page-header">
                <h1 className="recovery-page-title">Відновлення</h1>
                <p className="recovery-page-subtitle">
                    Відновлюйте сили та енергію між тренуваннями
                </p>
            </div>

            <div className="recovery-activities-grid">
                {recoveryActivities.map(activity => (
                    <div
                        key={activity.id}
                        className="recovery-activity-card"
                        onClick={() => handleStartActivity(activity)}
                    >
                        <div className="activity-icon-large">{activity.icon}</div>
                        <h3 className="activity-name">{activity.name}</h3>
                        <p className="activity-description">{activity.description}</p>
                        <div className="activity-duration">⏱️ {activity.duration}</div>
                        <div className="activity-benefits">
                            {activity.benefits.map((benefit, idx) => (
                                <span key={idx} className="benefit-tag">{benefit}</span>
                            ))}
                        </div>
                        <button className="activity-start-btn">Почати</button>
                    </div>
                ))}
            </div>

            {selectedActivity && (
                <div className="activity-modal-overlay" onClick={() => setSelectedActivity(null)}>
                    <div className="activity-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="activity-modal-header">
                            <h2>{selectedActivity.icon} {selectedActivity.name}</h2>
                            <button onClick={() => setSelectedActivity(null)}>×</button>
                        </div>
                        <div className="activity-modal-content">
                            <p>{selectedActivity.description}</p>
                            <div className="activity-benefits-list">
                                <h3>Переваги:</h3>
                                <ul>
                                    {selectedActivity.benefits.map((benefit, idx) => (
                                        <li key={idx}>{benefit}</li>
                                    ))}
                                </ul>
                            </div>
                            <button className="activity-start-modal-btn">
                                Почати {selectedActivity.duration}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}

