// src/components/Workouts/Filters.jsx
import React from "react";

export default function Filters({
    selectedCategory,
    selectedLevel,
    selectedDuration,
    selectedXp,
    onCategoryChange,
    onLevelChange,
    onDurationChange,
    onXpChange,
}) {
    const categories = ["all", "Сила", "Кардіо", "Розтяжка", "Інтенсив"];
    const levels = ["all", "Початківець", "Середній", "Просунутий"];
    const durations = ["all", "5-15 хв", "15-30 хв", "30-45 хв", "45+ хв"];
    const xpRanges = ["all", "5-10 XP", "10-20 XP", "20+ XP"];

    return (
        <div className="workouts-filters">
            <div className="filter-group">
                <label>Категорія:</label>
                <select
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="filter-select"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat === "all" ? "Всі категорії" : cat}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Рівень:</label>
                <select
                    value={selectedLevel}
                    onChange={(e) => onLevelChange(e.target.value)}
                    className="filter-select"
                >
                    {levels.map((lev) => (
                        <option key={lev} value={lev}>
                            {lev === "all" ? "Всі рівні" : lev}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>Час:</label>
                <select
                    value={selectedDuration}
                    onChange={(e) => onDurationChange(e.target.value)}
                    className="filter-select"
                >
                    {durations.map((dur) => (
                        <option key={dur} value={dur}>
                            {dur === "all" ? "Будь-який час" : dur}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <label>XP:</label>
                <select
                    value={selectedXp}
                    onChange={(e) => onXpChange(e.target.value)}
                    className="filter-select"
                >
                    {xpRanges.map((xp) => (
                        <option key={xp} value={xp}>
                            {xp === "all" ? "Будь-який XP" : xp}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

