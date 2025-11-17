import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "../HomePage";

describe("HomePage", () => {
    test("renders greeting with user name", async () => {

        localStorage.setItem(
            "userData",
            JSON.stringify({ name: "Kira" })
        );

        render(
            <MemoryRouter>
                <HomePage />
            </MemoryRouter>
        );

        await waitFor(() =>
            expect(screen.getByText(/kira/i)).toBeInTheDocument()
        );
    });
});
