// src/services/api.js
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5007",
});

// --- РЕЄСТРАЦІЯ ---
export const registerUser = (data) =>
    // !!! КРИТИЧНО: Повертаємо user з об'єкта відповіді !!!
    API.post("/register", data).then(res => res.data.user);


// --- ЛОГІН ---
export const loginUser = (email, password) =>
    // !!! КРИТИЧНО: Повертаємо user з об'єкта відповіді !!!
    API.post("/login", { email, password }).then(res => res.data.user);


// --- ОНОВЛЕННЯ ПРОФІЛЮ (для ProfilePage) ---
export const saveProfile = (data) => {
    return API.post("/profile/save", data);
};

// --- ОТРИМАННЯ КОРИСТУВАЧА ---
export const getUser = (email) =>
    API.get(`/user/${email}`).then(res => res.data);