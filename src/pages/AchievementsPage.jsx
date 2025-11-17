// src/pages/AchievementsPage.jsx
import React from "react";

import Footer from "../components/Layout/Footer";
import Badge from "../components/Achievements/Badge";

export default function AchievementsPage() {
    const badges = [
        {
            id: 1,
            title: "Перший крок",
            description: "Зареєструвалася та заповнила профіль.",
            icon: "🌱",
        },
        {
            id: 2,
            title: "3 дні підряд",
            description: "Тренувалася три дні поспіль.",
            icon: "🔥",
        },
        {
            id: 3,
            title: "Перший тиждень",
            description: "Не здалася й виконала план за тиждень.",
            icon: "🏅",
        },
    ];

    return (
        <>
            <Navbar />
            <main className="page-wrapper">
                <section className="page-header">
                    <h1>Досягнення</h1>
                    <p>Невеликі перемоги, які варто відзначити.</p>
                </section>

                <section className="achievements-grid">
                    {badges.map((b) => (
                        <Badge key={b.id} badge={b} />
                    ))}
                </section>
            </main>
            <Footer />
        </>
    );
}
