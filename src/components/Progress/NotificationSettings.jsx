// src/components/Progress/NotificationSettings.jsx
import React, { useState, useEffect } from "react";
import { getNotificationSettings, saveNotificationSettings, getRandomPhrase } from "../../services/progress";
import "../../styles/progress.css";
import "../../styles/notifications-enhanced.css";

export default function NotificationSettings() {
    const [settings, setSettings] = useState({
        enabled: false,
        frequency: 2,
        waterReminders: true,
        workoutReminders: false
    });
    const [testPhrase, setTestPhrase] = useState(null);

    useEffect(() => {
        const saved = getNotificationSettings();
        setSettings(saved);
    }, []);

    const handleSave = () => {
        saveNotificationSettings(settings);
        alert("Налаштування збережено!");
    };

    const handleTestNotification = () => {
        const phrase = getRandomPhrase("water", 2100, 1000);
        setTestPhrase(phrase);
        setTimeout(() => setTestPhrase(null), 3000);
    };

    const requestNotificationPermission = async () => {
        if ("Notification" in window) {
            const permission = await Notification.requestPermission();
            if (permission === "granted") {
                setSettings(prev => ({ ...prev, enabled: true }));
            }
        } else {
            alert("Ваш браузер не підтримує сповіщення");
        }
    };

    return (
        <div className="notification-settings-container">
            <div className="notification-settings-header">
                <h2 className="notification-settings-title">Нагадування та мотивація</h2>
            </div>

            <div className="notification-settings-content">
                <div className="notification-setting-item">
                    <div className="setting-info">
                        <h3 className="setting-title">Увімкнути нагадування</h3>
                        <p className="setting-description">
                            Отримуйте нагадування про воду та тренування
                        </p>
                    </div>
                    <div className="setting-control">
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={settings.enabled}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        requestNotificationPermission();
                                    } else {
                                        setSettings(prev => ({ ...prev, enabled: false }));
                                    }
                                }}
                            />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                </div>

                {settings.enabled && (
                    <>
                        <div className="notification-setting-item">
                            <div className="setting-info">
                                <h3 className="setting-title">Частота нагадувань</h3>
                                <p className="setting-description">
                                    Кожні скільки годин надсилати нагадування
                                </p>
                            </div>
                            <div className="setting-control">
                                <select
                                    className="frequency-select"
                                    value={settings.frequency}
                                    onChange={(e) => setSettings(prev => ({
                                        ...prev,
                                        frequency: parseInt(e.target.value)
                                    }))}
                                >
                                    <option value="1">Кожну годину</option>
                                    <option value="2">Кожні 2 години</option>
                                    <option value="3">Кожні 3 години</option>
                                    <option value="4">Кожні 4 години</option>
                                </select>
                            </div>
                        </div>

                        <div className="notification-setting-item">
                            <div className="setting-info">
                                <h3 className="setting-title">Нагадування про воду</h3>
                                <p className="setting-description">
                                    Отримувати нагадування про споживання води
                                </p>
                            </div>
                            <div className="setting-control">
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.waterReminders}
                                        onChange={(e) => setSettings(prev => ({
                                            ...prev,
                                            waterReminders: e.target.checked
                                        }))}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                        </div>

                        <div className="notification-setting-item">
                            <div className="setting-info">
                                <h3 className="setting-title">Нагадування про тренування</h3>
                                <p className="setting-description">
                                    Отримувати нагадування про тренування
                                </p>
                            </div>
                            <div className="setting-control">
                                <label className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.workoutReminders}
                                        onChange={(e) => setSettings(prev => ({
                                            ...prev,
                                            workoutReminders: e.target.checked
                                        }))}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                        </div>
                    </>
                )}

                <div className="notification-test">
                    <h3 className="test-title">Тест мотиваційної фрази</h3>
                    <button className="test-btn" onClick={handleTestNotification}>
                        Показати приклад
                    </button>
                    {testPhrase && (
                        <div className="test-phrase">
                            <span className="test-phrase-icon">{testPhrase.icon}</span>
                            <span className="test-phrase-text">{testPhrase.text}</span>
                        </div>
                    )}
                </div>

                <button className="notification-save-btn" onClick={handleSave}>
                    Зберегти налаштування
                </button>
            </div>
        </div>
    );
}

