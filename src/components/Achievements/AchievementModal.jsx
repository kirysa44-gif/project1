// src/components/Achievements/AchievementModal.jsx
import React from "react";
import "../../styles/achievements.css";

export default function AchievementModal({ achievement, onClose }) {
    if (!achievement) return null;

    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        return date.toLocaleDateString('uk-UA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="achievement-modal-overlay" onClick={onClose}>
            <div className="achievement-modal" onClick={(e) => e.stopPropagation()}>
                <div className="achievement-modal-header">
                    <h2 className="achievement-modal-title">Досягнення</h2>
                    <button className="achievement-modal-close" onClick={onClose}>✖️</button>
                </div>

                <div className="achievement-modal-content">
                    <div className="achievement-modal-icon-large">
                        {achievement.icon}
                    </div>

                    <h3 className="achievement-modal-name">{achievement.title}</h3>

                    <p className="achievement-modal-description">{achievement.description}</p>

                    {achievement.unlockedAt && (
                        <div className="achievement-modal-date">
                            <span className="date-label">Отримано:</span>
                            <span className="date-value">{formatDate(achievement.unlockedAt)}</span>
                        </div>
                    )}

                    {!achievement.unlocked && achievement.progress !== undefined && (
                        <div className="achievement-modal-progress">
                            <div className="achievement-progress-bar">
                                <div
                                    className="achievement-progress-fill"
                                    style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                                ></div>
                            </div>
                            <span className="achievement-progress-text">
                                {achievement.progress} / {achievement.target}
                            </span>
                        </div>
                    )}

                    {achievement.unlocked && (
                        <div className="achievement-modal-badge">
                            <span className="badge-icon">✓</span>
                            <span className="badge-text">Досягнуто</span>
                        </div>
                    )}
                </div>

                <div className="achievement-modal-footer">
                    <button className="achievement-modal-btn" onClick={onClose}>
                        Закрити
                    </button>
                </div>
            </div>
        </div>
    );
}

