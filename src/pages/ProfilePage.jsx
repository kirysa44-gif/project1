// src/pages/ProfilePage.jsx - ПОВНИЙ КОД З ВИПРАВЛЕННЯМИ ЗБЕРЕЖЕННЯ

import React, { useEffect, useState, useMemo } from "react";
import { getUserXp, calculateLevel } from "../services/xp";
import { calculateStreak, getAllAchievements } from "../services/progress";
import AchievementModal from "../components/Achievements/AchievementModal";
import "../styles/profile.css";
import Footer from "../components/Layout/Footer";
import { saveProfile } from "../services/api";

export default function ProfilePage() {
    const [form, setForm] = useState({
        name: "",
        age: "",
        height: "",
        weight: "",
        goal: "",
        gender: "",
        level: "",
        photo: null,
    });

    const [userId, setUserId] = useState(null);
    const [xpData, setXpData] = useState({ xp: 0, level: 1 });
    const [streak, setStreak] = useState(0);
    const [achievements, setAchievements] = useState([]);
    const [selectedAchievement, setSelectedAchievement] = useState(null);

    // ====== ЗАВАНТАЖЕННЯ ДАНИХ З LOCALSTORAGE ======
    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem("userData")) || {};
            const quiz = JSON.parse(localStorage.getItem("quizProfile")) || {};

            // 1. Встановлюємо ID користувача
            setUserId(stored.id || null);

            // 2. Встановлюємо дані форми, використовуючи stored як пріоритет
            setForm({
                name: stored.name || quiz.name || "",
                age: stored.age || quiz.age || "",
                height: stored.height || quiz.height || "",
                weight: stored.weight || quiz.weight || "",
                goal: stored.goal || quiz.goal || "",
                gender: stored.gender || quiz.gender || "Не вказано",
                level: stored.level || quiz.level || "Новачок",
                photo: stored.photo || null,
            });

            // 3. Завантажуємо XP та рівень
            const xp = getUserXp();
            setXpData(xp);

            // 4. Завантажуємо streak
            const { getActivityHistory } = require("../services/progress");
            const history = getActivityHistory(365);
            const currentStreak = calculateStreak(history);
            setStreak(currentStreak);

            // 5. Завантажуємо досягнення
            const allAchievements = getAllAchievements();
            setAchievements(allAchievements);
        } catch (e) {
            console.error("Помилка завантаження профілю з LocalStorage:", e);
        }
    }, []);

    // Оновлення поля
    const updateField = (field, value) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    // ====== ЗБЕРЕЖЕННЯ ФОТО (Base64) - ВИДАЛЯЄМО З LOCALSTORAGE ======
    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const img = reader.result;
            updateField("photo", img);

            // ВИПРАВЛЕННЯ КВОТИ: photo зберігається тільки в стані (state)
            const stored = JSON.parse(localStorage.getItem("userData")) || {};
            const updatedUserData = { ...stored };

            localStorage.setItem("userData", JSON.stringify(updatedUserData));

            window.dispatchEvent(new Event('storage'));
        };
        reader.readAsDataURL(file);
    };

    // ====== ВИДАЛЕННЯ ФОТО ======
    const handleDeletePhoto = () => {
        updateField("photo", null);
        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        const updatedUserData = { ...stored };
        localStorage.setItem("userData", JSON.stringify(updatedUserData));
        window.dispatchEvent(new Event('storage'));
    };

    // ====== РОЗРАХУНОК ІМТ ======
    const { bmi, bmiLabel } = useMemo(() => {
        const h = Number(form.height);
        const w = Number(form.weight);
        if (!h || !w) return { bmi: null, bmiLabel: "Введіть зріст і вагу" };

        const m = h / 100;
        const val = w / (m * m);
        let label = "";
        if (val < 18.5) label = "Недостатня вага";
        else if (val < 25) label = "Норма";
        else if (val < 30) label = "Надлишкова вага";
        else label = "Ожиріння";

        return { bmi: val.toFixed(1), bmiLabel: label };
    }, [form.height, form.weight]);

    const displayGender = (key) => {
        if (key === 'male') return 'Чоловік';
        if (key === 'female') return 'Жінка';
        return form.gender;
    }


    // ====== ЗБЕРЕЖЕННЯ ПРОФІЛЮ (КЛЮЧОВА ФУНКЦІЯ) ======
    const handleSave = async (e) => {
        e.preventDefault();

        // Перевірка ID користувача
        if (!userId) {
            alert("Помилка: Не вдалося знайти ID користувача для збереження.");
            return;
        }

        const stored = JSON.parse(localStorage.getItem("userData")) || {};

        const payload = {
            id: userId,
            name: form.name,
            age: Number(form.age) || null,
            height: Number(form.height) || null,
            weight: Number(form.weight) || null,
            goal: form.goal || null,
            // photo не надсилається на бекенд
        };

        try {
            // 1. Викликаємо API для збереження в БД
            const response = await saveProfile(payload);

            // Якщо бекенд повертає об'єкт користувача у форматі { message: "OK", user: {...} }
            const savedUser = response.data.user;

            // 2. Об'єднуємо ВСІ дані (старі дані + дані з БД + photo зі стану)
            const updated = {
                ...stored, // Зберігаємо старі ключі (email, password, gender, level)
                ...savedUser, // Оновлюємо дані з БД (name, age, height, weight, goal)
                photo: form.photo, // Зберігаємо photo зі стану форми (для відображення)
            };

            // 3. Зберігаємо оновлений об'єкт у LocalStorage
            localStorage.setItem("userData", JSON.stringify(updated));

            alert("Профіль успішно збережено! ✅");
            window.dispatchEvent(new Event('storage'));

        } catch (error) {
            console.error("Помилка збереження профілю в БД:", error);
            alert("Помилка збереження. Перевірте консоль.");
        }
    };


    return (
        <>
            <main className="profile-wrapper">
                <section className="page-header">
                    <h1>Профіль</h1>
                    <p>Оновлюй дані, щоб рекомендації були точнішими.</p>
                </section>

                <section className="profile-container">
                    {/* ==== ФОРМА ==== */}
                    <form className="profile-form" onSubmit={handleSave}>

                        {/* === ВЕРХНІЙ БЛОК: ФОТО + ІМ'Я === */}
                        <div className="form-top-block">
                            {/* БЛОК ФОТО */}
                            <div className="profile-photo-section">
                                <div className="profile-photo-wrapper">
                                    <img
                                        src={form.photo || "/default-avatar.png"}
                                        alt="avatar"
                                        className="profile-photo"
                                    />

                                    <label className="photo-upload-btn">
                                        Змінити фото
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handlePhotoUpload}
                                            hidden
                                        />
                                    </label>

                                    {form.photo && (
                                        <button className="photo-delete-btn" onClick={handleDeletePhoto}>
                                            Видалити
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* ПОЛЕ ІМ'Я */}
                            <div className="form-group name-field">
                                <label>Ім’я</label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => updateField("name", e.target.value)}
                                />
                            </div>
                        </div>

                        {/* === ОСНОВНІ ПОЛЯ ФОРМИ (2 СТОВПЧИКИ) === */}

                        {/* 1. РЯДОК: Вік, Зріст */}
                        <div className="form-group">
                            <label>Вік</label>
                            <input
                                type="number"
                                value={form.age}
                                onChange={(e) => updateField("age", e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Зріст (см)</label>
                            <input
                                type="number"
                                value={form.height}
                                onChange={(e) => updateField("height", e.target.value)}
                            />
                        </div>

                        {/* 2. РЯДОК: Вага, Стать (read-only) */}
                        <div className="form-group">
                            <label>Вага (кг)</label>
                            <input
                                type="number"
                                value={form.weight}
                                onChange={(e) => updateField("weight", e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label>Стать (фіксовано)</label>
                            <input
                                type="text"
                                value={displayGender(form.gender)}
                                disabled
                            />
                        </div>

                        {/* 3. РЯДОК: Рівень (read-only), Головна ціль (select) */}
                        <div className="form-group">
                            <label>Рівень (автоматично)</label>
                            <input
                                type="text"
                                value={form.level}
                                disabled
                            />
                        </div>

                        <div className="form-group">
                            <label>Головна ціль</label>
                            <select
                                value={form.goal}
                                onChange={(e) => updateField("goal", e.target.value)}
                            >
                                <option value="">Обрати...</option>
                                <option value="lose_weight">Схуднення</option>
                                <option value="gain_muscle">Набір м’язів</option>
                                <option value="keep_fit">Підтримувати форму</option>
                                <option value="tone">Тонус та енергія</option>
                            </select>
                        </div>

                        <button type="submit" className="profile-save-btn">
                            Зберегти зміни
                        </button>
                    </form>

                    {/* ==== ОГЛЯД - ОФОРМЛЕННЯ КАРТКАМИ ==== */}
                    <aside className="profile-summary">
                        <h3>Швидкий огляд</h3>

                        <div className="summary-grid">
                            <div className="profile-summary-card">
                                <span className="summary-label">ІМТ</span>
                                <p className="summary-value">{bmi || "—"}</p>
                                <p className="summary-hint">{bmiLabel || "Введіть зріст і вагу"}</p>
                            </div>

                            <div className="profile-summary-card primary-card">
                                <span className="summary-label">Ціль</span>
                                <p className="summary-value">
                                    {form.goal === "lose_weight" && "Схуднення"}
                                    {form.goal === "gain_muscle" && "Набір м'язів"}
                                    {form.goal === "keep_fit" && "Підтримка форми"}
                                    {form.goal === "tone" && "Тонус та енергія"}
                                    {!form.goal && "Не вказано"}
                                </p>
                                <p className="summary-hint">
                                    Рівень: {form.level || "—"}
                                </p>
                            </div>

                            <div className="profile-summary-card">
                                <span className="summary-label">Рівень</span>
                                <p className="summary-value">{xpData.level}</p>
                                <p className="summary-hint">{xpData.xp} XP</p>
                            </div>

                            <div className="profile-summary-card">
                                <span className="summary-label">Серія</span>
                                <p className="summary-value">{streak} днів</p>
                                <p className="summary-hint">🔥 Тренувань підряд</p>
                            </div>
                        </div>

                        {/* Досягнення */}
                        <div className="profile-achievements-section">
                            <h4 className="achievements-section-title">Досягнення</h4>
                            <div className="achievements-icons-grid">
                                {achievements.map((ach) => (
                                    <button
                                        key={ach.id}
                                        className={`achievement-icon-btn ${ach.unlocked ? "unlocked" : "locked"}`}
                                        onClick={() => setSelectedAchievement(ach)}
                                        title={ach.title}
                                    >
                                        <span className="achievement-icon">{ach.icon}</span>
                                        {ach.unlocked && (
                                            <span className="achievement-check">✓</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="profile-actions-section">
                            <button 
                                className="profile-action-btn"
                                onClick={() => alert("Функція в розробці")}
                            >
                                Змінити пароль
                            </button>
                        </div>
                    </aside>
                </section>
            </main>

            {selectedAchievement && (
                <AchievementModal
                    achievement={selectedAchievement}
                    onClose={() => setSelectedAchievement(null)}
                />
            )}

            <Footer />
        </>
    );
}