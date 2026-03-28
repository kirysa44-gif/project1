// src/components/Progress/CalendarView.jsx
import React, { useState, useEffect } from "react";
import { getActivityHistory, getDayStatus } from "../../services/progress";
import DayModal from "./DayModal";
import "../../styles/progress.css";
import "../../styles/calendar-enhanced.css";

export default function CalendarView() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [history, setHistory] = useState([]);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        loadHistory();
    }, [currentDate]);

    const loadHistory = () => {
        const data = getActivityHistory(30);
        setHistory(data);
    };

    const getDaysInMonth = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        const days = [];
        
        // Дні попереднього місяця
        const prevMonth = new Date(year, month, 0);
        const prevMonthDays = prevMonth.getDate();
        for (let i = startingDayOfWeek - 1; i >= 0; i--) {
            days.push({
                date: new Date(year, month - 1, prevMonthDays - i),
                isCurrentMonth: false
            });
        }
        
        // Дні поточного місяця
        for (let day = 1; day <= daysInMonth; day++) {
            days.push({
                date: new Date(year, month, day),
                isCurrentMonth: true
            });
        }
        
        // Дні наступного місяця для заповнення
        const remainingDays = 42 - days.length;
        for (let day = 1; day <= remainingDays; day++) {
            days.push({
                date: new Date(year, month + 1, day),
                isCurrentMonth: false
            });
        }
        
        return days;
    };

    const handleDayClick = (date) => {
        setSelectedDate(date);
        setShowModal(true);
    };

    const handleModalClose = () => {
        setShowModal(false);
        setSelectedDate(null);
        loadHistory();
    };

    const getDayData = (date) => {
        const dateStr = date.toISOString().split('T')[0];
        return history.find(d => d.date === dateStr) || null;
    };

    const getStatusClass = (date) => {
        const dayData = getDayData(date);
        const status = getDayStatus(dayData);
        return `calendar-day-status ${status}`;
    };

    const monthNames = [
        "Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень",
        "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"
    ];

    const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

    const navigateMonth = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + direction);
            return newDate;
        });
    };

    const days = getDaysInMonth();

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <button className="calendar-nav-btn" onClick={() => navigateMonth(-1)}>
                    ←
                </button>
                <h2 className="calendar-month-title">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <button className="calendar-nav-btn" onClick={() => navigateMonth(1)}>
                    →
                </button>
            </div>

            <div className="calendar-legend">
                <div className="legend-item">
                    <span className="legend-color workout"></span>
                    <span>Тренування</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color recovery"></span>
                    <span>Відновлення</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color partial"></span>
                    <span>Часткове</span>
                </div>
                <div className="legend-item">
                    <span className="legend-color none"></span>
                    <span>Без активності</span>
                </div>
            </div>

            <div className="calendar-grid">
                {weekDays.map(day => (
                    <div key={day} className="calendar-weekday">{day}</div>
                ))}
                
                {days.map((day, index) => {
                    const isToday = day.date.toDateString() === new Date().toDateString();
                    return (
                        <div
                            key={index}
                            className={`calendar-day ${!day.isCurrentMonth ? "other-month" : ""} ${isToday ? "today" : ""}`}
                            onClick={() => handleDayClick(day.date)}
                        >
                            <span className="calendar-day-number">{day.date.getDate()}</span>
                            {day.isCurrentMonth && (
                                <div className={getStatusClass(day.date)}></div>
                            )}
                        </div>
                    );
                })}
            </div>

            {showModal && selectedDate && (
                <DayModal
                    date={selectedDate}
                    onClose={handleModalClose}
                    onUpdate={loadHistory}
                />
            )}
        </div>
    );
}

