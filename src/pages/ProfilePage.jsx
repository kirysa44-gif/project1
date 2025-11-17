// src/pages/ProfilePage.jsx
import React, { useEffect, useState, useMemo } from "react";
import "../styles/profile.css";
import Footer from "../components/Layout/Footer";

export default function ProfilePage() {
    const [form, setForm] = useState({
        name: "",
        age: "",
        height: "",
        weight: "",
        goal: "",
        photo: null,
    });

    // ====== ЗАВАНТАЖЕННЯ ДАНИХ З LOCALSTORAGE ======
    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem("userData")) || {};
            const quiz = JSON.parse(localStorage.getItem("quizProfile")) || {};

            setForm({
                name: stored.name || "",
                age: stored.age || quiz.age || "",
                height: stored.height || quiz.height || "",
                weight: stored.weight || quiz.weight || "",
                goal: stored.goal || quiz.goal || "",
                photo: stored.photo || null,   // <<<< ВАЖЛИВО
            });
        } catch (e) {
            console.error(e);
        }
    }, []);

    // Оновлення поля
    const updateField = (field, value) =>
        setForm((prev) => ({ ...prev, [field]: value }));

    // ====== ЗАВАНТАЖЕННЯ НОВОГО ФОТО ======
    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const img = reader.result;

            updateField("photo", img);

            const stored = JSON.parse(localStorage.getItem("userData")) || {};
            stored.photo = img;
            localStorage.setItem("userData", JSON.stringify(stored));
        };
        reader.readAsDataURL(file);
    };

    // ====== ВИДАЛЕННЯ ФОТО ======
    const handleDeletePhoto = () => {
        updateField("photo", null);

        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        stored.photo = null;
        localStorage.setItem("userData", JSON.stringify(stored));
    };

    // ====== РОЗРАХУНОК ІМТ ======
    const { bmi, bmiLabel } = useMemo(() => {
        const h = Number(form.height);
        const w = Number(form.weight);
        if (!h || !w) return { bmi: null, bmiLabel: "" };

        const m = h / 100;
        const val = w / (m * m);
        let label = "";
        if (val < 18.5) label = "Недостатня вага";
        else if (val < 25) label = "Норма";
        else if (val < 30) label = "Надлишкова вага";
        else label = "Ожиріння";

        return { bmi: val.toFixed(1), bmiLabel: label };
    }, [form.height, form.weight]);

    // ====== ЗБЕРЕЖЕННЯ ПРОФІЛЮ ======
    const handleSave = (e) => {
        e.preventDefault();

        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        const updated = {
            ...stored,
            name: form.name,
            age: Number(form.age) || null,
            height: Number(form.height) || null,
            weight: Number(form.weight) || null,
            goal: form.goal || null,
            photo: form.photo || null,
        };

        localStorage.setItem("userData", JSON.stringify(updated));
        alert("Профіль збережено! ✅");
    };

    return (
        <>
            <main className="profile-wrapper">
                <section className="profile-header">
                    <h1>Профіль</h1>
                    <p>Оновлюй дані, щоб рекомендації були точнішими.</p>
                </section>

                <section className="profile-container">

                    {/* ==== БЛОК ФОТО ==== */}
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

                    {/* ==== ФОРМА ==== */}
                    <form className="profile-form" onSubmit={handleSave}>
                        <div className="form-group">
                            <label>Ім’я</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={(e) => updateField("name", e.target.value)}
                            />
                        </div>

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

                        <div className="form-group">
                            <label>Вага (кг)</label>
                            <input
                                type="number"
                                value={form.weight}
                                onChange={(e) => updateField("weight", e.target.value)}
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

                    {/* ==== ОГЛЯД ==== */}
                    <aside className="profile-summary">
                        <h3>Швидкий огляд</h3>

                        <div className="summary-item">
                            <span>ІМТ</span>
                            <p className="value">{bmi || "—"}</p>
                            <p className="hint">{bmiLabel || "Введіть зріст і вагу"}</p>
                        </div>

                        <div className="summary-item">
                            <span>Ціль</span>
                            <p className="value">
                                {form.goal === "lose_weight" && "Схуднення"}
                                {form.goal === "gain_muscle" && "Набір м’язів"}
                                {form.goal === "keep_fit" && "Підтримка форми"}
                                {form.goal === "tone" && "Тонус та енергія"}
                                {!form.goal && "Не вказано"}
                            </p>
                        </div>
                    </aside>

                </section>
            </main>

            <Footer />
        </>
    );
}
