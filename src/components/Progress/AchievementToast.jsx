// src/components/Progress/AchievementToast.jsx
import React, { useEffect } from "react";
import "../../styles/progress.css";

export default function AchievementToast({ achievement, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="achievement-toast">
            <div className="achievement-toast-content">
                <div className="achievement-toast-icon">{achievement.icon}</div>
                <div className="achievement-toast-text">
                    <h3 className="achievement-toast-title">Нове досягнення!</h3>
                    <p className="achievement-toast-description">{achievement.title}</p>
                </div>
                <button className="achievement-toast-close" onClick={onClose}>×</button>
            </div>
        </div>
    );
}

