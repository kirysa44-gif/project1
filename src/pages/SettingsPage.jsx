// src/pages/SettingsPage.jsx
import React, { useState, useEffect } from "react";
import { getCurrentLanguage, setLanguage, t } from "../services/i18n";
import { getNotificationSettings, saveNotificationSettings } from "../services/progress";
import { useNavigate } from "react-router-dom";
import "../styles/settings.css";

export default function SettingsPage() {
    const [language, setCurrentLang] = useState(getCurrentLanguage());
    const [theme, setTheme] = useState(localStorage.getItem("app_theme") || "light");
    const [notifications, setNotifications] = useState(getNotificationSettings());
    const navigate = useNavigate();

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const handleLanguageChange = (newLang) => {
        setLanguage(newLang);
        setCurrentLang(newLang);
    };

    const handleThemeChange = (newTheme) => {
        setTheme(newTheme);
        localStorage.setItem("app_theme", newTheme);
        document.documentElement.setAttribute("data-theme", newTheme);
    };

    const handleNotificationSave = () => {
        saveNotificationSettings(notifications);
        alert("Налаштування збережено!");
    };

    const handleLogout = () => {
        if (window.confirm("Ви впевнені, що хочете вийти?")) {
            localStorage.removeItem("userData");
            navigate("/login");
        }
    };

    return (
        <main className="settings-page">
            <div className="settings-page-header">
                <h1 className="settings-page-title">Налаштування</h1>
            </div>

            <div className="settings-sections">
                {/* Локалізація */}
                <div className="settings-section">
                    <h2 className="settings-section-title">🌐 Локалізація</h2>
                    <div className="settings-item">
                        <label className="settings-label">Мова інтерфейсу</label>
                        <select
                            className="settings-select"
                            value={language}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                        >
                            <option value="uk">Українська</option>
                            <option value="en">English</option>
                            <option value="pl">Polski</option>
                        </select>
                    </div>
                </div>

                {/* Тема */}
                <div className="settings-section">
                    <h2 className="settings-section-title">🎨 Тема</h2>
                    <div className="settings-item">
                        <label className="settings-label">Колірна схема</label>
                        <div className="theme-selector">
                            <button
                                className={`theme-btn ${theme === "light" ? "active" : ""}`}
                                onClick={() => handleThemeChange("light")}
                            >
                                ☀️ Світла
                            </button>
                            <button
                                className={`theme-btn ${theme === "dark" ? "active" : ""}`}
                                onClick={() => handleThemeChange("dark")}
                            >
                                🌙 Темна
                            </button>
                        </div>
                    </div>
                </div>

                {/* Сповіщення */}
                <div className="settings-section">
                    <h2 className="settings-section-title">🔔 Сповіщення</h2>
                    <div className="settings-item">
                        <div className="setting-toggle-wrapper">
                            <label className="setting-toggle-label">Увімкнути сповіщення</label>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={notifications.enabled}
                                    onChange={(e) => setNotifications({
                                        ...notifications,
                                        enabled: e.target.checked
                                    })}
                                />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    {notifications.enabled && (
                        <>
                            <div className="settings-item">
                                <label className="settings-label">Частота</label>
                                <select
                                    className="settings-select"
                                    value={notifications.frequency}
                                    onChange={(e) => setNotifications({
                                        ...notifications,
                                        frequency: parseInt(e.target.value)
                                    })}
                                >
                                    <option value="1">Кожну годину</option>
                                    <option value="2">Кожні 2 години</option>
                                    <option value="3">Кожні 3 години</option>
                                    <option value="4">Кожні 4 години</option>
                                </select>
                            </div>

                            <div className="settings-item">
                                <div className="setting-toggle-wrapper">
                                    <label className="setting-toggle-label">Стиль сповіщень</label>
                                    <select
                                        className="settings-select"
                                        value={notifications.style || "standard"}
                                        onChange={(e) => setNotifications({
                                            ...notifications,
                                            style: e.target.value
                                        })}
                                    >
                                        <option value="standard">Стандартний</option>
                                        <option value="motivational">Мотиваційний</option>
                                    </select>
                                </div>
                            </div>
                        </>
                    )}

                    <button className="settings-save-btn" onClick={handleNotificationSave}>
                        Зберегти налаштування сповіщень
                    </button>
                </div>

                {/* Акаунт */}
                <div className="settings-section">
                    <h2 className="settings-section-title">🔐 Акаунт</h2>
                    <div className="settings-item">
                        <button className="settings-action-btn" onClick={() => alert("Функція в розробці")}>
                            Змінити пароль
                        </button>
                        <button className="settings-action-btn danger" onClick={handleLogout}>
                            Вийти з акаунта
                        </button>
                    </div>
                </div>

                {/* Повідомлення */}
                <div className="settings-section">
                    <h2 className="settings-section-title">📱 Повідомлення</h2>
                    <div className="settings-item">
                        <div className="setting-toggle-wrapper">
                            <label className="setting-toggle-label">Email сповіщення</label>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    defaultChecked={true}
                                />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    <div className="settings-item">
                        <div className="setting-toggle-wrapper">
                            <label className="setting-toggle-label">Push-сповіщення</label>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    defaultChecked={true}
                                />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
