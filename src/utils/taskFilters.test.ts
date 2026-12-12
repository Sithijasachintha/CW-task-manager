import { describe, expect, it } from "vitest";
import type { Task } from "../types/task";
import { filterAndSortTasks } from "./taskFilters";

const tasks: Task[] = [
  {
    id: 1,
    title: "Write report",
    description: "Coursework draft for the module",
    priority: "High",
    status: "Pending",
    dueDate: "2027-01-05",
    category: "University",
  },
  {
    id: 2,
    title: "Buy milk",
    description: "Supermarket run",
    priority: "Low",
    status: "Completed",
    dueDate: "2026-12-10",
    category: "Personal",
  },
];

describe("filterAndSortTasks", () => {
  it("filters by search text and status, and sorts high priority first", () => {
    const searched = filterAndSortTasks(tasks, {
      search: "report",
      status: "All",
      priority: "All",
      sort: "dueDate",
    });
    expect(searched.map((task) => task.title)).toEqual(["Write report"]);

    const pending = filterAndSortTasks(tasks, {
      search: "",
      status: "Pending",
      priority: "All",
      sort: "title",
    });
    expect(pending.map((task) => task.title)).toEqual(["Write report"]);

    const byPriority = filterAndSortTasks(tasks, {
      search: "",
      status: "All",
      priority: "All",
      sort: "priority",
    });
    expect(byPriority.map((task) => task.priority)).toEqual(["High", "Low"]);
  });
});