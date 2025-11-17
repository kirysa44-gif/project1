import React from "react";
import { useNavigate } from "react-router-dom";

function StartPage() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("userData"));

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h1 className="auth-title">Вітаємо, {user?.name || "користувачу"}! 🎉</h1>

                <p className="auth-subtitle">
                    Щоб створити персональний план — пройдіть коротке опитування.
                </p>

                <button
                    className="auth-btn"
                    onClick={() => navigate("/quiz")}
                >
                    Пройти опитування
                </button>

                <button
                    className="auth-btn secondary"
                    onClick={() => navigate("/home")}
                >
                    Перейти на головну
                </button>
            </div>
        </div>
    );
}

export default StartPage;
