// src/services/plan.js
import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const savePlan = (data) => API.post('/plan', data);
export const getPlan = (userId) => API.get(`/plan/${userId}`);
// src/services/plan.js — ДОДАЙ
export const completeExercise = (id) => API.put(`/plan/${id}/complete`);