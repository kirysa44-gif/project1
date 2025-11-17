// src/components/Layout/Footer.jsx
import React from "react";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} FitTogether. Маленькі кроки — великий результат 💚</p>
        </footer>
    );
}
