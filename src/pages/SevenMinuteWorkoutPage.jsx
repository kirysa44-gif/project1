// src/pages/SevenMinuteWorkoutPage.jsx
import React, { useState, useEffect } from "react";
import { sevenMinuteWorkouts, getWorkoutByCategory } from "../data/sevenMinuteWorkouts";
import { addXp } from "../services/xp";
import "../styles/workouts.css";

export default function SevenMinuteWorkoutPage() {
    const [selectedCategory, setSelectedCategory] = useState("cardio");
    const [workout, setWorkout] = useState(null);
    const [currentExercise, setCurrentExercise] = useState(0);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isRest, setIsRest] = useState(false);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        const selected = getWorkoutByCategory(selectedCategory);
        setWorkout(selected);
        setCurrentExercise(0);
        setTimeLeft(selected?.exercises[0]?.duration || 30);
        setIsRunning(false);
        setIsRest(false);
        setCompleted(false);
    }, [selectedCategory]);

    useEffect(() => {
        let interval = null;
        
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            if (isRest) {
                // Завершили відпочинок, переходимо до наступної вправи
                if (currentExercise < workout.exercises.length - 1) {
                    setCurrentExercise(prev => prev + 1);
                    setTimeLeft(workout.exercises[currentExercise + 1].duration);
                    setIsRest(false);
                } else {
                    // Тренування завершено
                    setIsRunning(false);
                    setCompleted(true);
                    addXp(15, "Тренування за 7 хвилин");
                }
            } else {
                // Завершили вправу, переходимо до відпочинку
                setIsRest(true);
                setTimeLeft(workout.exercises[currentExercise].rest || 10);
            }
        }
        
        return () => clearInterval(interval);
    }, [isRunning, timeLeft, currentExercise, isRest, workout]);

    const handleStart = () => {
        setIsRunning(true);
    };

    const handlePause = () => {
        setIsRunning(false);
    };

    const handleReset = () => {
        setCurrentExercise(0);
        setTimeLeft(workout.exercises[0].duration);
        setIsRunning(false);
        setIsRest(false);
        setCompleted(false);
    };

    if (!workout) return <div>Завантаження...</div>;

    const currentEx = workout.exercises[currentExercise];
    const progress = ((workout.exercises.length - currentExercise) / workout.exercises.length) * 100;

    return (
        <main className="seven-minute-page">
            <div className="seven-minute-header">
                <h1 className="seven-minute-title">Тренування за 7 хвилин</h1>
                <div className="category-selector">
                    {["cardio", "stretch", "warmup"].map(cat => (
                        <button
                            key={cat}
                            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat === "cardio" && "💪 Кардіо"}
                            {cat === "stretch" && "🧘 Розтяжка"}
                            {cat === "warmup" && "🔥 Зарядка"}
                        </button>
                    ))}
                </div>
            </div>

            {!completed ? (
                <div className="workout-session">
                    <div className="workout-progress-bar">
                        <div
                            className="workout-progress-fill"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>

                    <div className="workout-exercise-display">
                        <div className="exercise-icon-large">{currentEx.icon}</div>
                        <h2 className="exercise-name">{currentEx.name}</h2>
                        <div className="exercise-counter">
                            Вправа {currentExercise + 1} з {workout.exercises.length}
                        </div>
                    </div>

                    <div className="workout-timer">
                        <div className={`timer-circle ${isRest ? "rest" : "work"}`}>
                            <span className="timer-time">{timeLeft}</span>
                            <span className="timer-label">{isRest ? "Відпочинок" : "Вправа"}</span>
                        </div>
                    </div>

                    <div className="workout-controls">
                        {!isRunning ? (
                            <button className="workout-btn start" onClick={handleStart}>
                                ▶ Почати
                            </button>
                        ) : (
                            <button className="workout-btn pause" onClick={handlePause}>
                                ⏸ Пауза
                            </button>
                        )}
                        <button className="workout-btn reset" onClick={handleReset}>
                            ↻ Скинути
                        </button>
                    </div>

                    <div className="workout-exercises-list">
                        <h3>Вправи:</h3>
                        <div className="exercises-mini-list">
                            {workout.exercises.map((ex, idx) => (
                                <div
                                    key={idx}
                                    className={`exercise-mini-item ${
                                        idx === currentExercise ? "current" : ""
                                    } ${idx < currentExercise ? "completed" : ""}`}
                                >
                                    <span>{ex.icon}</span>
                                    <span>{ex.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="workout-completed">
                    <div className="completed-icon">🎉</div>
                    <h2>Тренування завершено!</h2>
                    <p>Ти отримав 15 XP за тренування</p>
                    <button className="workout-btn" onClick={handleReset}>
                        Почати знову
                    </button>
                </div>
            )}
        </main>
    );
}

