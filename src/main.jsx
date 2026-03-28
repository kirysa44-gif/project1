import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { initTheme } from "./services/theme";
import "./index.css";
import "./styles/global.css";
import "./styles/dark-theme.css";

// Ініціалізація теми при завантаженні
initTheme();

ReactDOM.createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);
