// src/components/Auth/Register.jsx
import React, { useState } from "react";
import { registerUser } from "../../services/api";
import { useNavigate } from "react-router-dom";
import "../../styles/auth.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showRepeatPassword, setShowRepeatPassword] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== repeatPassword) {
            setError("Паролі не співпадають");
            return;
        }

        try {
            // registerUser тепер повертає ЧИСТИЙ об'єкт користувача (з id)
            const userObject = await registerUser({ name, email, password });

            // Зберігаємо чистий об'єкт у LocalStorage
            localStorage.setItem("userData", JSON.stringify(userObject));

            // Дозволити пройти тест
            localStorage.setItem("justRegistered", "true");

            // Одразу на тест
            navigate("/quiz");

        } catch (err) {
            console.error(err);
            // Перевірка на помилку дублювання email від бекенду
            if (err.response && err.response.status === 409) {
                setError("Користувач з таким email вже існує.");
            } else {
                setError("Помилка реєстрації. Спробуйте інший email");
            }
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h1 className="auth-title">Реєстрація</h1>

                {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleRegister} className="auth-form">

                    <label>Ім’я</label>
                    <input
                        type="text"
                        placeholder="Ваше ім’я"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="example@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Пароль</label>
                    <div className="input-password">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Мінімум 6 символів"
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

                    <label>Повторіть пароль</label>
                    <div className="input-password">
                        <input
                            type={showRepeatPassword ? "text" : "password"}
                            placeholder="Повторіть пароль"
                            value={repeatPassword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                            required
                        />
                        <span
                            className="eye-icon"
                            onClick={() =>
                                setShowRepeatPassword(!showRepeatPassword)
                            }
                        >
                            {showRepeatPassword ? "🙈" : "👁"}
                        </span>
                    </div>

                    <button type="submit" className="auth-btn">
                        Зареєструватися
                    </button>
                </form>

                <p className="auth-switch">
                    Маєте акаунт?
                    <span onClick={() => navigate("/login")}> Увійти</span>
                </p>
            </div>
        </div>
    );
}

export default Register;