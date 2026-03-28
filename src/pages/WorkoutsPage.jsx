// src/pages/WorkoutsPage.jsx
import React, { useState, useEffect } from "react";
import WorkoutList from "../components/Workouts/WorkoutList";
import Filters from "../components/Workouts/Filters";
import "../styles/workouts.css";

export default function WorkoutsPage() {
    const [user, setUser] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedLevel, setSelectedLevel] = useState("all");
    const [selectedType, setSelectedType] = useState("all");
    const [selectedDuration, setSelectedDuration] = useState("all");
    const [selectedXp, setSelectedXp] = useState("all");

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

    return (
        <main className="workouts-page">
            <div className="workouts-header">
                <h1 className="workouts-title">Вправи та тренування</h1>
                <p className="workouts-subtitle">
                    Обирай тренування під свій настрій та рівень
                </p>
            </div>

            {/* Таби типів вправ */}
            <div className="workouts-tabs">
                <button
                    className={`workout-tab ${selectedType === "all" ? "active" : ""}`}
                    onClick={() => setSelectedType("all")}
                >
                    Всі
                </button>
                <button
                    className={`workout-tab ${selectedType === "Сила" ? "active" : ""}`}
                    onClick={() => setSelectedType("Сила")}
                >
                    💪 Сила
                </button>
                <button
                    className={`workout-tab ${selectedType === "Кардіо" ? "active" : ""}`}
                    onClick={() => setSelectedType("Кардіо")}
                >
                    ❤️ Кардіо
                </button>
                <button
                    className={`workout-tab ${selectedType === "Розтяжка" ? "active" : ""}`}
                    onClick={() => setSelectedType("Розтяжка")}
                >
                    🧘 Розтяжка
                </button>
            </div>

            <Filters
                selectedCategory={selectedCategory}
                selectedLevel={selectedLevel}
                selectedDuration={selectedDuration}
                selectedXp={selectedXp}
                onCategoryChange={setSelectedCategory}
                onLevelChange={setSelectedLevel}
                onDurationChange={setSelectedDuration}
                onXpChange={setSelectedXp}
            />

            <WorkoutList
                category={selectedCategory}
                level={selectedLevel}
                type={selectedType}
                duration={selectedDuration}
                xp={selectedXp}
                user={user}
            />
        </main>
    );
}
