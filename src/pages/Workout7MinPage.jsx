// src/pages/Workout7MinPage.jsx
import React, { useState, useEffect } from "react";
import { addXP } from "../../services/xp";
import "../../styles/workout-7min.css";

const exercises = {
    cardio: [
        { name: "Біг на місці", duration: 30, emoji: "🏃", description: "Бігайте на місці з високим підніманням колін" },
        { name: "Берпі", duration: 30, emoji: "🤸", description: "Повний берпі з віджиманням" },
        { name: "Стрибки", duration: 30, emoji: "🦘", description: "Стрибки з підняттям рук" },
        { name: "Альпініст", duration: 30, emoji: "⛰️", description: "Швидкі підтягування колін" },
        { name: "Високі коліна", duration: 30, emoji: "🦵", description: "Піднімайте коліна високо" }
    ],
    stretch: [
        { name: "Розтяжка шиї", duration: 20, emoji: "🧘", description: "Повільні обертання головою" },
        { name: "Розтяжка плечей", duration: 20, emoji: "🤲", description: "Кругові рухи плечами" },
        { name: "Наклони вперед", duration: 20, emoji: "🙇", description: "Наклоняйтесь до підлоги" },
        { name: "Розтяжка ніг", duration: 20, emoji: "🦵", description: "Розтяжка передньої частини стегна" },
        { name: "Розтяжка спини", duration: 20, emoji: "🧘", description: "Поворот тулуба" }
    ],
    warmup: [
        { name: "Зарядка", duration: 20, emoji: "💪", description: "Загальна розминка" },
        { name: "Махи руками", duration: 20, emoji: "👋", description: "Кругові махи" },
        { name: "Присідання", duration: 20, emoji: "🦵", description: "Легкі присідання" },
        { name: "Віджимання", duration: 20, emoji: "💪", description: "5-10 віджимань" },
        { name: "Планка", duration: 20, emoji: "🛑", description: "Стояти в планці" }
    ]
};

export default function Workout7MinPage() {
    const [category, setCategory] = useState("cardio");
    const [isActive, setIsActive] = useState(false);
    const [currentExercise, setCurrentExercise] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [workoutExercises, setWorkoutExercises] = useState([]);

    useEffect(() => {
        setWorkoutExercises(exercises[category] || exercises.cardio);
    }, [category]);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (isActive && timeLeft === 0) {
            handleNextExercise();
        }
    }, [isActive, timeLeft]);

    const startWorkout = () => {
        setCurrentExercise(0);
        setTimeLeft(workoutExercises[0]?.duration || 30);
        setIsActive(true);
    };

    const handleNextExercise = () => {
        if (currentExercise < workoutExercises.length - 1) {
            setCurrentExercise(currentExercise + 1);
            setTimeLeft(workoutExercises[currentExercise + 1].duration);
        } else {
            finishWorkout();
        }
    };

    const finishWorkout = () => {
        setIsActive(false);
        addXP("workout");
        alert("Тренування завершено! +20 XP");
    };

    const pauseWorkout = () => {
        setIsActive(false);
    };

    const resetWorkout = () => {
        setIsActive(false);
        setCurrentExercise(0);
        setTimeLeft(0);
    };

    return (
        <main className="workout-7min-page">
            <div className="workout-7min-header">
                <h1 className="workout-7min-title">Тренування за 7 хвилин</h1>
                <p className="workout-7min-subtitle">
                    Компактні тренування для зайнятих людей
                </p>
            </div>

            {!isActive && (
                <div className="workout-7min-categories">
                    <h3 className="categories-title">Оберіть категорію</h3>
                    <div className="categories-grid">
                        <button
                            className={`category-card ${category === "cardio" ? "active" : ""}`}
                            onClick={() => setCategory("cardio")}
                        >
                            <span className="category-emoji">🏃</span>
                            <span className="category-name">Кардіо</span>
                        </button>
                        <button
                            className={`category-card ${category === "stretch" ? "active" : ""}`}
                            onClick={() => setCategory("stretch")}
                        >
                            <span className="category-emoji">🧘</span>
                            <span className="category-name">Розтяжка</span>
                        </button>
                        <button
                            className={`category-card ${category === "warmup" ? "active" : ""}`}
                            onClick={() => setCategory("warmup")}
                        >
                            <span className="category-emoji">💪</span>
                            <span className="category-name">Зарядка</span>
                        </button>
                    </div>

                    <div className="workout-exercises-preview">
                        <h4>Вправи у тренуванні:</h4>
                        <div className="exercises-list">
                            {workoutExercises.map((ex, idx) => (
                                <div key={idx} className="exercise-preview">
                                    <span>{ex.emoji}</span>
                                    <span>{ex.name}</span>
                                    <span>{ex.duration}с</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="workout-start-btn" onClick={startWorkout}>
                        Почати тренування
                    </button>
                </div>
            )}

            {isActive && workoutExercises[currentExercise] && (
                <div className="workout-active">
                    <div className="workout-timer">
                        <div className="timer-circle">
                            <span className="timer-time">{timeLeft}</span>
                            <span className="timer-label">секунд</span>
                        </div>
                    </div>

                    <div className="workout-exercise">
                        <div className="exercise-emoji-large">
                            {workoutExercises[currentExercise].emoji}
                        </div>
                        <h2 className="exercise-name-large">
                            {workoutExercises[currentExercise].name}
                        </h2>
                        <p className="exercise-description">
                            {workoutExercises[currentExercise].description}
                        </p>
                    </div>

                    <div className="workout-progress">
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${((currentExercise + 1) / workoutExercises.length) * 100}%`
                                }}
                            ></div>
                        </div>
                        <div className="progress-text">
                            Вправа {currentExercise + 1} / {workoutExercises.length}
                        </div>
                    </div>

                    <div className="workout-controls">
                        <button className="workout-pause-btn" onClick={pauseWorkout}>
                            Пауза
                        </button>
                        <button className="workout-skip-btn" onClick={handleNextExercise}>
                            Пропустити
                        </button>
                        <button className="workout-reset-btn" onClick={resetWorkout}>
                            Скинути
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}

