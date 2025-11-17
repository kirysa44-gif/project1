import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "../styles/home.css";

export default function HomePage() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem("userData");
            if (stored) {
                setUser(JSON.parse(stored));
            }
        } catch (e) {
            console.error(e);
        }
    }, []);

    if (!user) {
        return (
            <div className="page-centered">
                <p>Завантаження...</p>
            </div>
        );
    }

    return (
        <main className="home-page">

            {/* HERO */}
            <div className="hero-container">
                <h1 className="hero-title">
                    Привіт, {user.name?.trim() || "друже"}! 👋
                </h1>

                <p className="hero-subtitle">Радий бачити тебе знову!</p>
            </div>

            {/* ГОЛОВНА СІТКА */}
            <section className="home-grid">

                {/* ЛІВА КАРТКА */}
                <div className="home-card">
                    <h2>Що зробимо сьогодні?</h2>
                    <p className="home-card-text">
                        Обери один із розділів — і ми підкажемо наступний крок.
                    </p>

                    <div className="menu-grid">
                        <Link to="/plan" className="menu-item">
                            📅 План тренувань
                            <span>Тижневий план, підібраний під твій ритм.</span>
                        </Link>

                        <Link to="/workouts" className="menu-item">
                            💪 Бібліотека вправ
                            <span>Готові тренування для дому та залу.</span>
                        </Link>

                        <Link to="/profile" className="menu-item">
                            👤 Профіль
                            <span>Дані тіла, цілі та прогрес.</span>
                        </Link>

                        <Link to="/achievements" className="menu-item">
                            🏆 Досягнення
                            <span>Бейджі та серії тренувань.</span>
                        </Link>
                    </div>
                </div>

                {/* МОТИВАЦІЙНИЙ БЛОК (ПРАВО) */}
                <div className="home-side">
                    <div className="motivation-box">
                        <h3>Сьогодні — твій день!</h3>
                        <p>Ти можеш більше, ніж думаєш 💪</p>
                    </div>
                </div>

            </section>
        </main>
    );
}
