import { simulatedDelay } from "./delay";
import {
  isPriority,
  isStatus,
  type Task,
  type TaskDraft,
} from "../types/task";

const TASKS_PATH = "data/tasks.json";
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function tasksUrl(): string {
  return `${import.meta.env.BASE_URL}${TASKS_PATH}`;
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  if (
    !("id" in value) ||
    !("title" in value) ||
    !("description" in value) ||
    !("priority" in value) ||
    !("status" in value) ||
    !("dueDate" in value) ||
    !("category" in value)
  ) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    typeof value.priority === "string" &&
    isPriority(value.priority) &&
    typeof value.status === "string" &&
    isStatus(value.status) &&
    typeof value.dueDate === "string" &&
    DATE_PATTERN.test(value.dueDate) &&
    typeof value.category === "string"
  );
}

export function parseTasks(data: unknown): Task[] {
  if (!Array.isArray(data)) {
    throw new Error("Task data is not in the expected format.");
  }

  const tasks: Task[] = [];
  for (const item of data) {
    if (!isTask(item)) {
      throw new Error("Task data is not in the expected format.");
    }
    tasks.push(item);
  }
  return tasks;
}

let nextId = Date.now();

function createId(): number {
  nextId += 1;
  return nextId;
}

export async function fetchTasks(): Promise<Task[]> {
  await simulatedDelay();

  let response: Response;
  try {
    response = await fetch(tasksUrl());
  } catch {
    throw new Error("Could not reach the task file. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error("Could not load tasks. Please try again.");
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error("Task data is not in the expected format.");
  }

  return parseTasks(data);
}

/**
 * The JSON file cannot be changed from the browser.
 * These functions only simulate the network call. The store then updates client state.
 */
export async function createTask(draft: TaskDraft): Promise<Task> {
  await simulatedDelay();
  return { ...draft, id: createId() };
}

export async function updateTask(task: Task): Promise<Task> {
  await simulatedDelay();
  return task;
}

export async function deleteTask(id: number): Promise<number> {
  await simulatedDelay();
  return id;
}
