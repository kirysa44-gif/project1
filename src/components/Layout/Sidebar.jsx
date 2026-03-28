// src/components/Layout/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
    FaBars,
    FaTimes,
    FaHome,
    FaDumbbell,
    FaCalendar,
    FaUser,
    FaMedal,
    FaUtensils,
    FaCalculator,
    FaClipboardList,
    FaChartLine,
    FaTint,
    FaBell,
    FaUsers,
    FaGamepad,
    FaClock,
    FaGift,
    FaCog,
    FaLeaf,
    FaSeedling,
    FaBrain,
} from "react-icons/fa";


export default function Sidebar({ collapsed, onToggle, onLogout }) {
    const [user, setUser] = useState({});

    // Функція для завантаження даних
    const loadUserData = () => {
        const stored = JSON.parse(localStorage.getItem("userData")) || {};
        setUser(stored);
    };

    useEffect(() => {
        // 1. Завантажуємо дані при першому монтуванні
        loadUserData();

        // 2. Додаємо слухача для оновлення фото
        window.addEventListener('storage', loadUserData);

        // 3. Прибираємо слухача при демонтажі
        return () => {
            window.removeEventListener('storage', loadUserData);
        };
    }, []);

    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            <button className="sidebar-toggle" onClick={onToggle}>
                {collapsed ? <FaBars /> : <FaTimes />}
            </button>

            <h2 className="sidebar-logo">
                <span>FitTogether</span>
            </h2>

            <nav className="sidebar-menu scrollable">
                {/* Основні */}
                <div className="sidebar-section-title">Основні</div>
                
                <NavLink to="/home" className="sidebar-link">
                    <FaHome />
                    <span>Головна</span>
                </NavLink>

                <NavLink to="/workouts" className="sidebar-link">
                    <FaDumbbell />
                    <span>Тренування</span>
                </NavLink>

                <NavLink to="/progress/calendar" className="sidebar-link">
                    <FaCalendar />
                    <span>Календар прогресу</span>
                </NavLink>

                <NavLink to="/profile" className="sidebar-link">
                    <FaUser />
                    <span>Профіль</span>
                </NavLink>

                {/* Розділ Харчування */}
                <div className="sidebar-divider"></div>
                <div className="sidebar-section-title">Харчування</div>

                <NavLink to="/nutrition/diary" className="sidebar-link">
                    <FaUtensils />
                    <span>Мій раціон</span>
                </NavLink>

                <NavLink to="/nutrition/water" className="sidebar-link">
                    <FaTint />
                    <span>Вода</span>
                </NavLink>

                <NavLink to="/nutrition/plans" className="sidebar-link">
                    <FaClipboardList />
                    <span>Плани харчування</span>
                </NavLink>

                <NavLink to="/nutrition/calculator" className="sidebar-link">
                    <FaCalculator />
                    <span>Калькулятор</span>
                </NavLink>

                <NavLink to="/nutrition/recipes" className="sidebar-link">
                    <FaLeaf />
                    <span>Рекомендовані рецепти</span>
                </NavLink>

                <NavLink to="/nutrition/recipe-generator" className="sidebar-link">
                    <FaSeedling />
                    <span>Генератор рецептів</span>
                </NavLink>

                {/* Розділ Прогрес */}
                <div className="sidebar-divider"></div>
                <div className="sidebar-section-title">Прогрес</div>

                <NavLink to="/progress/recovery" className="sidebar-link">
                    <FaUser />
                    <span>Відновлення</span>
                </NavLink>

                <NavLink to="/progress/notifications" className="sidebar-link">
                    <FaBell />
                    <span>Нагадування</span>
                </NavLink>

                <NavLink to="/progress/analytics" className="sidebar-link">
                    <FaChartLine />
                    <span>Аналітика</span>
                </NavLink>

                <NavLink to="/achievements" className="sidebar-link">
                    <FaMedal />
                    <span>Досягнення</span>
                </NavLink>

                {/* Розділ Додаткове */}
                <div className="sidebar-divider"></div>
                <div className="sidebar-section-title">Додаткове</div>

                <NavLink to="/progress/workout-efficiency" className="sidebar-link">
                    <FaBrain />
                    <span>Оцінка тренування</span>
                </NavLink>

                <NavLink to="/gamification/avatar" className="sidebar-link">
                    <FaGamepad />
                    <span>Аватар і XP</span>
                </NavLink>

                <NavLink to="/gamification/family" className="sidebar-link">
                    <FaUsers />
                    <span>Командний режим</span>
                </NavLink>

                <NavLink to="/workouts/7min" className="sidebar-link">
                    <FaClock />
                    <span>7 хвилин</span>
                </NavLink>

                {/* Налаштування */}
                <div className="sidebar-divider"></div>
                <NavLink to="/settings" className="sidebar-link">
                    <FaCog />
                    <span>Налаштування</span>
                </NavLink>
            </nav>

            <button className="sidebar-logout" onClick={onLogout}>
                Вийти
            </button>
        </aside>
    );
}