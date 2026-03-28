// src/components/Workouts/WorkoutList.jsx
import React, { useState } from "react";
import { workouts } from "../../data/workouts";
import WorkoutCard from "./WorkoutCard";

export default function WorkoutList({ category, level, type, duration, xp, user }) {
    const [selectedWorkouts, setSelectedWorkouts] = useState([]);

    const getDurationMinutes = (durationStr) => {
        const match = durationStr.match(/(\d+)/);
        return match ? parseInt(match[1]) : 0;
    };

    const matchesDuration = (workout, filter) => {
        if (filter === "all") return true;
        const minutes = getDurationMinutes(workout.duration);
        if (filter === "5-15 хв") return minutes >= 5 && minutes < 15;
        if (filter === "15-30 хв") return minutes >= 15 && minutes < 30;
        if (filter === "30-45 хв") return minutes >= 30 && minutes < 45;
        if (filter === "45+ хв") return minutes >= 45;
        return true;
    };

    const matchesXp = (workout, filter) => {
        if (filter === "all") return true;
        if (filter === "5-10 XP") return workout.points >= 5 && workout.points <= 10;
        if (filter === "10-20 XP") return workout.points > 10 && workout.points <= 20;
        if (filter === "20+ XP") return workout.points > 20;
        return true;
    };

    const filteredWorkouts = workouts.filter((workout) => {
        const categoryMatch = category === "all" || workout.category === category;
        const levelMatch = level === "all" || workout.level === level;
        const typeMatch = type === "all" || workout.category === type;
        const durationMatch = matchesDuration(workout, duration);
        const xpMatch = matchesXp(workout, xp);
        return categoryMatch && levelMatch && typeMatch && durationMatch && xpMatch;
    });

    const handleAddToPlan = (workout) => {
        setSelectedWorkouts([...selectedWorkouts, workout.id]);
        // Here you would typically save to backend
        console.log("Added to plan:", workout);
    };

    const handleReplace = (oldId, newWorkout) => {
        setSelectedWorkouts(
            selectedWorkouts.map((id) => (id === oldId ? newWorkout.id : id))
        );
        console.log("Replaced workout:", oldId, "with", newWorkout);
    };

    if (filteredWorkouts.length === 0) {
        return (
            <div className="workouts-empty">
                <p>Не знайдено тренувань за обраними фільтрами.</p>
            </div>
        );
    }

    return (
        <div className="workouts-list">
            {filteredWorkouts.map((workout) => (
                <WorkoutCard
                    key={workout.id}
                    workout={workout}
                    onAddToPlan={handleAddToPlan}
                    onReplace={handleReplace}
                />
            ))}
        </div>
    );
}

