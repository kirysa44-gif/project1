// src/components/Nutrition/FoodSearchModal.jsx
import React, { useState, useMemo } from "react";
import { foodsDatabase } from "../../data/foods";
import FoodCard from "./FoodCard";
import "../../styles/nutrition.css";

export default function FoodSearchModal({ onClose, onSelect }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredFoods = useMemo(() => {
        return foodsDatabase.filter((food) => {
            const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "all" || food.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const categories = [
        { value: "all", label: "Всі" },
        { value: "breakfast", label: "Сніданок" },
        { value: "lunch", label: "Обід" },
        { value: "dinner", label: "Вечеря" },
        { value: "snack", label: "Перекус" },
    ];

    return (
        <div className="food-modal-overlay" onClick={onClose}>
            <div className="food-modal" onClick={(e) => e.stopPropagation()}>
                <div className="food-modal-header">
                    <h2 className="food-modal-title">Пошук продуктів</h2>
                    <button className="food-modal-close" onClick={onClose}>×</button>
                </div>

                <div className="food-modal-search">
                    <input
                        type="text"
                        className="food-modal-input"
                        placeholder="Введіть назву продукту..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                    />
                </div>

                <div className="food-modal-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat.value}
                            className={`food-modal-filter-btn ${selectedCategory === cat.value ? "active" : ""}`}
                            onClick={() => setSelectedCategory(cat.value)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="food-modal-results">
                    {filteredFoods.length === 0 ? (
                        <div className="food-modal-empty">
                            <p>Продуктів не знайдено</p>
                        </div>
                    ) : (
                        filteredFoods.map((food) => (
                            <FoodCard
                                key={food.id}
                                food={food}
                                onAdd={onSelect}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

