import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5007",
});

// --- РЕЄСТРАЦІЯ ---
export const registerUser = (data) =>
    API.post("/register", data);

// --- ЛОГІН ---
export const loginUser = (email, password) =>
    API.post("/login", { email, password });


// --- ОТРИМАННЯ КОРИСТУВАЧА ---
export const getUser = (email) =>
    API.get(`/user/${email}`).then(res => res.data);

// --- ЗБЕРЕЖЕННЯ ТЕСТУ (тимчасово заглушка) ---
export const saveUser = async (data) => {
    console.log("DEBUG saveUser:", data);
    return { data: { ok: true } };
};
