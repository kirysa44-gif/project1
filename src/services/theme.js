// src/services/theme.js - Управління темою
export const getTheme = () => {
    return localStorage.getItem("app_theme") || "light";
};

export const setTheme = (theme) => {
    localStorage.setItem("app_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    window.dispatchEvent(new Event("themechange"));
};

export const initTheme = () => {
    const theme = getTheme();
    document.documentElement.setAttribute("data-theme", theme);
};

// Ініціалізація при завантаженні
if (typeof document !== "undefined") {
    initTheme();
}

