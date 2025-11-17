import React, { useState, useEffect } from "react";

const MotivationalBot = () => {
    const messages = [
        "Ти зможеш!",
        "Ще трохи — і результат!",
        "Сьогодні — твій день!",
        "Ти вже на шляху!",
        "Твій прогрес неймовірний!",
        "Сильніше, ніж учора!"
    ];

    const [msg, setMsg] = useState("");

    useEffect(() => {
        setMsg(messages[Math.floor(Math.random() * messages.length)]);
    }, []);

    return (
        <div style={{
            background: "var(--accent)",
            color: "white",
            padding: "1rem",
            textAlign: "center",
            fontWeight: 600,
            margin: "2rem 0",
            borderRadius: "10px"
        }}>
            {msg}
        </div>
    );
};

export default MotivationalBot;
