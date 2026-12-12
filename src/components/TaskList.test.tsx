import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import type { Task } from "../types/task";
import TaskList from "./TaskList";

const sample: Task = {
  id: 1,
  title: "Finish the React coursework build",
  description: "Complete the remaining pages before the deadline.",
  priority: "High",
  status: "In Progress",
  dueDate: "2027-01-05",
  category: "University",
};

function renderList(tasks: Task[]) {
  return render(
    <MemoryRouter>
      <TaskList
        tasks={tasks}
        heading="Recent Tasks"
        emptyTitle="No tasks yet"
        emptyMessage="Add a task to get started."
      />
    </MemoryRouter>,
  );
}

describe("TaskList", () => {
  it("renders a link for each task", () => {
    renderList([sample]);

    expect(screen.getByRole("heading", { name: "Recent Tasks" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Finish the React coursework build/ }),
    ).toHaveAttribute("href", "/tasks/1");
  });

  it("shows an empty message when there are no tasks", () => {
    renderList([]);

    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
    expect(screen.getByText("Add a task to get started.")).toBeInTheDocument();
  });
});
