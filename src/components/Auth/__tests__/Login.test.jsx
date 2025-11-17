import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../../Auth/Login";

describe("Login Page", () => {
    test("renders Login page", () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        // Заголовок "Вхід"
        expect(screen.getByText(/вхід/i)).toBeInTheDocument();

        // Поля
        expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/пароль/i)).toBeInTheDocument();

        // Кнопка
        expect(screen.getByText(/увійти/i)).toBeInTheDocument();
    });
});
