// src/pages/WorkoutsPage.jsx
import React from "react";

import Footer from "../components/Layout/Footer";
import TrainingPlan from "../components/TrainingPlan.jsx";
import WorkoutSession from "../components/WorkoutSession.jsx";

export default function WorkoutsPage() {
    const todayWorkout = {
        title: "Фул-баді вдома",
        duration: "30 хв",
        level: "Новачок",
        focus: "Все тіло",
    };

    return (
        <>
            <Navbar />
            <main className="page-wrapper">
                <section className="page-header">
                    <h1>Вправи та тренування</h1>
                    <p>Обирай тренування під свій настрій та рівень.</p>
                </section>

                <section className="workouts-layout">
                    <div className="workouts-main">
                        <WorkoutSession workout={todayWorkout} />
                    </div>
                    <div className="workouts-side">
                        <TrainingPlan />
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
