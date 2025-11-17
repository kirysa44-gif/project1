import React from "react";
import DashboardLayout from "../components/Layout/DashboardLayout";
import PlanItem from "../components/Plan/PlanItem";
import ProgressChart from "../components/Plan/ProgressChart";

export default function PlanPage() {
    return (
        <DashboardLayout>
            <h1>Мій план тренувань</h1>

            <ProgressChart />

            <div className="plan-list">
                <PlanItem day="Понеділок" workout="Груди + Кардіо" />
                <PlanItem day="Вівторок" workout="Ноги" />
                <PlanItem day="Середа" workout="Спина" />
                <PlanItem day="Четвер" workout="Плечі" />
                <PlanItem day="П’ятниця" workout="Руки" />
                <PlanItem day="Субота" workout="Кардіо" />
                <PlanItem day="Неділя" workout="Відпочинок" />
            </div>
        </DashboardLayout>
    );
}
