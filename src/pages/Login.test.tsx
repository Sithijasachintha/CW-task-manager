import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { useAuthStore } from "../store/useAuthStore";
import Login from "./Login";

describe("Login form", () => {
  beforeEach(() => {
    sessionStorage.clear();
    useAuthStore.setState({ token: null, username: null, expiresAt: null, notice: null });
  });

  it("shows field errors and keeps sign in disabled when the values are too short", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

    const submit = screen.getByRole("button", { name: "Sign in" });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText("Username"), "ab");
    expect(screen.getByText("Username must be at least 3 characters.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Password"), "123");
    expect(screen.getByText("Password must be at least 6 characters.")).toBeInTheDocument();
    expect(submit).toBeDisabled();
  });
});
