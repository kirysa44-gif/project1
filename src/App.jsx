// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import LandingPage from "./components/Landing/LandingPage";
import OnboardingQuiz from "./components/Quiz/OnboardingQuiz";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

import HomePage from "./pages/HomePage";
import PlanPage from "./pages/PlanPage";
import ProfilePage from "./pages/ProfilePage";
import WorkoutsPage from "./pages/WorkoutsPage";
import AchievementsPage from "./pages/AchievementsPage";

import ProtectedQuizRoute from "./components/Auth/ProtectedQuizRoute";
import DashboardLayout from "./components/Layout/DashboardLayout";

export default function App() {
    return (
        <Routes>
            {/* Лендінг без меню */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Тест тільки після реєстрації */}
            <Route element={<ProtectedQuizRoute />}>
                <Route path="/quiz" element={<OnboardingQuiz />} />
            </Route>

            {/* Усі «внутрішні» сторінки під одним Layout з меню */}
            <Route element={<DashboardLayout />}>
                <Route path="/home" element={<HomePage />} />
                <Route path="/plan" element={<PlanPage />} />
                <Route path="/workouts" element={<WorkoutsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
            </Route>
        </Routes>
    );
}
