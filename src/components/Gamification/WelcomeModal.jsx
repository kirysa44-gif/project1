// src/components/Gamification/WelcomeModal.jsx
import React, { useState, useEffect } from "react";
import { addXp } from "../../services/xp";
import "../../styles/gamification.css";

export default function WelcomeModal({ onClose }) {
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        // Перевірка чи показували сьогодні
        const today = new Date().toISOString().split('T')[0];
        const lastShown = localStorage.getItem("welcome_modal_last_shown");
        
        if (lastShown === today) {
            if (onClose) onClose();
            return;
        }

        // Показуємо модальне вікно
        setAnimated(true);
        
        // Нараховуємо XP
        addXp(10, "Щоденний вхід");
        
        // Зберігаємо дату показу
        localStorage.setItem("welcome_modal_last_shown", today);
    }, [onClose]);

    const handleContinue = () => {
        if (onClose) onClose();
    };

    if (!animated) return null;

    return (
        <div className="welcome-modal-overlay" onClick={handleContinue}>
            <div className="welcome-modal" onClick={(e) => e.stopPropagation()}>
                <div className="welcome-modal-content">
                    <div className="welcome-icon-animated">⭐</div>
                    <h2 className="welcome-title">Дякуємо, що Ви з нами!</h2>
                    <p className="welcome-message">
                        Раді бачити Вас знову! Ви отримали <strong>+10 XP</strong> 🙌
                    </p>
                    <button className="welcome-continue-btn" onClick={handleContinue}>
                        Продовжити
                    </button>
                </div>
            </div>
        </div>
    );
}

