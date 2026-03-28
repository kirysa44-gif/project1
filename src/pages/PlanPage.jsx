import React, { useState, useEffect } from "react";
import PlanItem from "../components/Plan/PlanItem";
import ProgressChart from "../components/Plan/ProgressChart";
import "../styles/plan.css";

export default function PlanPage() {
    const [user, setUser] = useState(null);
    const [currentWeek, setCurrentWeek] = useState(1);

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

    const weekDays = [
        { day: "Понеділок", workout: "Груди + Кардіо", completed: false },
        { day: "Вівторок", workout: "Ноги", completed: false },
        { day: "Середа", workout: "Спина", completed: false },
        { day: "Четвер", workout: "Плечі", completed: false },
        { day: "П'ятниця", workout: "Руки", completed: false },
        { day: "Субота", workout: "Кардіо", completed: false },
        { day: "Неділя", workout: "Відпочинок", completed: false },
    ];

    return (
        <main className="plan-page">
            <div className="plan-header">
                <h1 className="plan-title">Мій план тренувань</h1>
                <div className="week-selector">
                    <button
                        className="week-btn"
                        onClick={() => setCurrentWeek(Math.max(1, currentWeek - 1))}
                        disabled={currentWeek === 1}
                    >
                        ←
                    </button>
                    <span className="week-label">Тиждень {currentWeek}</span>
                    <button
                        className="week-btn"
                        onClick={() => setCurrentWeek(currentWeek + 1)}
                    >
                        →
                    </button>
                </div>
            </div>

            <ProgressChart user={user} />

            <div className="plan-list">
                {weekDays.map((item, index) => (
                    <PlanItem
                        key={index}
                        day={item.day}
                        workout={item.workout}
                        completed={item.completed}
                        week={currentWeek}
                    />
                ))}
            </div>
        </main>
    );
}
