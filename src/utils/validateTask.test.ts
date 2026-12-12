import { describe, expect, it } from "vitest";
import { validateTask } from "./validateTask";

describe("validateTask", () => {
  it("reports a short title and a due date in the past", () => {
    const errors = validateTask(
      {
        title: "No",
        description: "This description is long enough.",
        priority: "High",
        status: "Pending",
        dueDate: "2000-01-01",
        category: "Study",
      },
      { allowPastDue: false },
    );

    expect(errors.title).toBe("Title must be at least 3 characters.");
    expect(errors.dueDate).toBe("Due date cannot be in the past.");
  });
});
