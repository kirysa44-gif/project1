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
import NutritionDiaryPage from "./pages/NutritionDiaryPage";
import NutritionCalculatorPage from "./pages/NutritionCalculatorPage";
import NutritionPlansPage from "./pages/NutritionPlansPage";
import NutritionAnalyticsPage from "./pages/NutritionAnalyticsPage";
import ProgressCalendarPage from "./pages/ProgressCalendarPage";
import ProgressAchievementsPage from "./pages/ProgressAchievementsPage";
import ProgressWaterPage from "./pages/ProgressWaterPage";
import ProgressNotificationsPage from "./pages/ProgressNotificationsPage";
import RecoveryPage from "./pages/RecoveryPage";
import WorkoutEfficiencyPage from "./pages/WorkoutEfficiencyPage";
import RecommendedRecipesPage from "./pages/RecommendedRecipesPage";
import RecipeGeneratorPage from "./pages/RecipeGeneratorPage";
import AvatarXpPage from "./pages/AvatarXpPage";
import FamilyModePage from "./pages/FamilyModePage";
import SevenMinuteWorkoutPage from "./pages/SevenMinuteWorkoutPage";
import SettingsPage from "./pages/SettingsPage";
import ProgressAnalyticsPage from "./pages/ProgressAnalyticsPage";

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
                
                {/* Модуль харчування */}
                <Route path="/nutrition/diary" element={<NutritionDiaryPage />} />
                <Route path="/nutrition/calculator" element={<NutritionCalculatorPage />} />
                <Route path="/nutrition/plans" element={<NutritionPlansPage />} />
                <Route path="/nutrition/analytics" element={<NutritionAnalyticsPage />} />
                
                {/* Модуль Прогрес і гідратація */}
                <Route path="/progress/calendar" element={<ProgressCalendarPage />} />
                <Route path="/progress/achievements" element={<ProgressAchievementsPage />} />
                <Route path="/progress/water" element={<ProgressWaterPage />} />
                <Route path="/progress/notifications" element={<ProgressNotificationsPage />} />
                <Route path="/progress/recovery" element={<RecoveryPage />} />
                <Route path="/progress/analytics" element={<ProgressAnalyticsPage />} />
                <Route path="/nutrition/water" element={<ProgressWaterPage />} />
                <Route path="/progress/workout-efficiency" element={<WorkoutEfficiencyPage />} />
                
                {/* Додаткові сторінки харчування */}
                <Route path="/nutrition/recipes" element={<RecommendedRecipesPage />} />
                <Route path="/nutrition/recipe-generator" element={<RecipeGeneratorPage />} />
                
                {/* Гейміфікація */}
                <Route path="/gamification/avatar" element={<AvatarXpPage />} />
                <Route path="/gamification/family" element={<FamilyModePage />} />
                
                {/* Тренування */}
                <Route path="/workouts/7min" element={<SevenMinuteWorkoutPage />} />
                
                {/* Налаштування */}
                <Route path="/settings" element={<SettingsPage />} />
            </Route>
        </Routes>
    );
}
