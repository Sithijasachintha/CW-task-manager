import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";
import { useAuthStore } from "../store/useAuthStore";
import ProtectedRoute from "./ProtectedRoute";

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route path="/tasks" element={<h1>Task list</h1>} />
        </Route>
        <Route path="/login" element={<h1>Sign in</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    sessionStorage.clear();
    useAuthStore.setState({ token: null, username: null, expiresAt: null, notice: null });
  });

  it("sends anonymous visitors to the sign-in page", () => {
    renderAt("/tasks");
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("sends visitors with an expired token to the sign-in page", () => {
    useAuthStore.setState({
      token: "demo.student.1",
      username: "student",
      expiresAt: Date.now() - 1000,
    });

    renderAt("/tasks");
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
  });

  it("shows the page when the token is still valid", () => {
    useAuthStore.setState({
      token: "demo.student.1",
      username: "student",
      expiresAt: Date.now() + 60_000,
    });

    renderAt("/tasks");
    expect(screen.getByRole("heading", { name: "Task list" })).toBeInTheDocument();
  });
});
