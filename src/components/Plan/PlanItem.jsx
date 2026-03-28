// src/components/Plan/PlanItem.jsx
import React, { useState } from "react";
import "../../styles/plan-item.css";

export default function PlanItem({ day, workout, completed, week }) {
    const [isCompleted, setIsCompleted] = useState(completed);

    const handleToggle = () => {
        setIsCompleted(!isCompleted);
    };

    return (
        <div className={`plan-item ${isCompleted ? "completed" : ""}`}>
            <div className="plan-item-header">
                <h3 className="plan-item-day">{day}</h3>
                <button
                    className={`plan-item-checkbox ${isCompleted ? "checked" : ""}`}
                    onClick={handleToggle}
                    aria-label={isCompleted ? "Позначити як невиконане" : "Позначити як виконане"}
                >
                    {isCompleted ? "✓" : ""}
                </button>
            </div>
            <p className="plan-item-workout">{workout}</p>
            {isCompleted && (
                <div className="plan-item-success">
                    <span>🎉 Виконано!</span>
                </div>
            )}
        </div>
    );
}
