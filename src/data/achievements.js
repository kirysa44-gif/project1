// src/data/achievements.js
export const ACHIEVEMENTS = [
    { id: 1, name: 'Перше тренування', condition: user => user.points >= 10 },
    { id: 2, name: 'Тиждень без пропусків', condition: user => user.streak >= 7 },
    { id: 3, name: 'Силовий герой', condition: user => user.points >= 100 },
];