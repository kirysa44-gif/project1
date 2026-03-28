// src/components/Auth/Login.jsx - ПОВНИЙ ВИПРАВЛЕНИЙ КОД

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";
import "../../styles/auth.css";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        setError("");

        try {
            // loginUser тепер повертає ЧИСТИЙ об'єкт користувача (з id)
            const userObject = await loginUser(email, password);

            // Зберігаємо чистий об'єкт у LocalStorage
            localStorage.setItem("userData", JSON.stringify(userObject));

            // Видаляємо прапорець реєстрації (якщо він був)
            localStorage.removeItem("justRegistered");

            // Перенаправляємо на головну сторінку
            navigate("/home");

        } catch (err) {
            console.error("Помилка входу:", err);
            // Загальне повідомлення про помилку для користувача
            setError("Невірний логін або пароль");
        }
    }

    return (
        <div className="auth-wrapper">
            <div className="auth-card">

                <h1 className="auth-title">Вхід</h1>
                <p className="auth-subtitle">Раді бачити вас знову 💚</p>

                {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleLogin} className="auth-form">

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Введіть email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Пароль</label>
                    <div className="input-password">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Ваш пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <span
                            className="eye-icon"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "🙈" : "👁"}
                        </span>
                    </div>

                    <button type="submit" className="auth-btn">
                        Увійти
                    </button>
                </form>

                <p className="auth-switch">
                    Немає акаунта?
                    <span onClick={() => navigate("/register")}> Зареєструватися</span>
                </p>
            </div>
        </div>
    );
}