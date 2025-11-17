import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ------------------ БАЗА ДАНИХ --------------------
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        console.error("Помилка підключення MySQL:", err);
        return;
    }
    console.log("MySQL підключено!");
});

// ------------------ РЕЄСТРАЦІЯ --------------------
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [name, email, password], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "DB error" });
        }
        res.json({ message: "OK" });
    });
});

// ------------------ ЛОГІН --------------------
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ error: "DB error" });

        if (results.length === 0) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        res.json({ message: "OK", user: results[0] });
    });
});

// ------------------ ОТРИМАТИ ДАНІ КОРИСТУВАЧА --------------------
app.get("/user/:email", (req, res) => {
    const email = req.params.email;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], (err, results) => {
        if (err) return res.status(500).json({ error: "DB error" });

        res.json(results[0] || null);
    });
});

// ------------------ ЗАПУСК СЕРВЕРА --------------------
const PORT = process.env.PORT || 5007;

app.listen(PORT, () =>
    console.log(`Сервер працює: http://localhost:${PORT}`)
);
