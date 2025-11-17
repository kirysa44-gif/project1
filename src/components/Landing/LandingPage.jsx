// src/components/Landing/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../landing/landingPage.css"; // тут твій CSS з hero-card, hero-buttons і т.д.

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="landing-wrapper">
            <header className="landing-header">
                <h1>FitTogether</h1>
                <p>Твій персональний помічник у світі фітнесу</p>
            </header>

            <section className="landing-hero">
                <div className="hero-card">
                    <h2>Почни шлях до кращої версії себе</h2>
                    <p>
                        Кілька простих відповідей — і ми створимо персональну
                        фітнес-програму саме для тебе.
                    </p>

                    <div className="hero-buttons">
                        <button
                            className="btn-primary"
                            onClick={() => navigate("/register")}
                        >
                            Реєстрація
                        </button>
                        <button className="btn-light" onClick={() => navigate("/login")}>
                            Увійти
                        </button>
                    </div>
                </div>

                <div className="hero-img">
                    <img src="/landing/fitness.jpg" alt="Fitness woman" />
                </div>
            </section>

            <section className="landing-info">
                <h3>Персональні рекомендації на кожен день</h3>
                <p>
                    Ми аналізуємо твої цілі, дані тіла, ритм життя та рівень активності,
                    щоб створити найкращий план саме для тебе.
                </p>
            </section>
        </div>
    );
}
