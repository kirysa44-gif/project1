import React from "react";

function Hero({ user }) {
    return (
        <div style={{
            padding: "2rem",
            textAlign: "center",
            background: "var(--accent-light)",
            borderRadius: "12px",
            marginTop: "1rem"
        }}>
            <h1 style={{ color: "var(--dark)" }}>
                Привіт, <strong>{user.name}</strong> 👋
            </h1>
            <p style={{ marginTop: "0.5rem", color: "var(--dark)" }}>
                Радий бачити тебе знову!
            </p>
        </div>
    );
}

export default Hero;
