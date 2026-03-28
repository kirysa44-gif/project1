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

    // 1. Вставка користувача
    const insertSql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

    db.query(insertSql, [name, email, password], (err, result) => {
        if (err) {
            console.error(err);
            // Помилка 1062 - Duplicate entry for unique key (email)
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ error: "Email already exists" });
            }
            return res.status(500).json({ error: "DB error" });
        }

        const newUserId = result.insertId;

        // 2. Отримання повного об'єкта користувача (з id, level, defaults)
        const selectSql = "SELECT * FROM users WHERE id = ?";
        db.query(selectSql, [newUserId], (selectErr, selectResults) => {
            if (selectErr || selectResults.length === 0) {
                return res.status(500).json({ error: "Registration failed, could not retrieve user" });
            }
            // ПОВЕРТАЄМО ПОВНИЙ ОБ'ЄКТ (КРИТИЧНО для фронтенду)
            res.json({ message: "OK", user: selectResults[0] });
        });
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

        // ПОВЕРТАЄМО ПОВНИЙ ОБ'ЄКТ КОРИСТУВАЧА
        res.json({ message: "OK", user: results[0] });
    });
});

// ------------------ ОНОВЛЕННЯ ПРОФІЛЮ --------------------
// Маршрут для збереження всіх редагованих полів з форми профілю
app.post("/profile/save", (req, res) => {
    const { id, name, age, height, weight, goal } = req.body;

    if (!id) {
        return res.status(400).json({ error: "User ID is required" });
    }

    const sql = `
        UPDATE users 
        SET name = ?, age = ?, height = ?, weight = ?, goal = ?
        WHERE id = ?
    `;

    // Виконуємо запит на оновлення
    db.query(sql, [name, age, height, weight, goal, id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "DB update failed" });
        }

        // Після оновлення, отримуємо оновлений об'єкт для повернення на фронтенд
        const selectSql = "SELECT * FROM users WHERE id = ?";
        db.query(selectSql, [id], (selectErr, selectResults) => {
            if (selectErr || selectResults.length === 0) {
                return res.json({ message: "OK, but retrieval failed" });
            }
            res.json({ message: "OK", user: selectResults[0] });
        });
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