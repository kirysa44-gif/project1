import React from "react";

export default function WorkoutSession({ workouts = [] }) {

    // Якщо масив пустий
    if (!Array.isArray(workouts) || workouts.length === 0) {
        return (
            <div className="workout-session">
                <h2>Сьогоднішні тренування</h2>
                <p>Поки що вправ не додано 💚</p>
            </div>
        );
    }

    const todayWorkouts = workouts.filter(
        (w) => w.day === new Date().getDay()
    );

    return (
        <div className="workout-session">
            <h2>Сьогоднішні тренування</h2>

            {todayWorkouts.length === 0 ? (
                <p>На сьогодні тренувань немає 🎉</p>
            ) : (
                <ul>
                    {todayWorkouts.map((w) => (
                        <li key={w.id}>{w.title}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
