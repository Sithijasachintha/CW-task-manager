import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchTasks } from "./taskService";

const sample = {
  id: 1,
  title: "Finish the React coursework build",
  description: "Complete the remaining pages before the deadline.",
  priority: "High",
  status: "In Progress",
  dueDate: "2027-01-05",
  category: "University",
};

describe("fetchTasks", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns tasks from the JSON file", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify([sample]), { status: 200 })),
    );

    const tasks = await fetchTasks();

    expect(tasks).toHaveLength(1);
    expect(tasks[0]?.title).toBe(sample.title);
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining("data/tasks.json"));
  });

  it("throws a friendly error when the file cannot be loaded", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("missing", { status: 500 })));

    await expect(fetchTasks()).rejects.toThrow("Could not load tasks");
  });

  it("throws when the JSON is not a list of tasks", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ tasks: [] }), { status: 200 })),
    );

    await expect(fetchTasks()).rejects.toThrow("expected format");
  });
});
