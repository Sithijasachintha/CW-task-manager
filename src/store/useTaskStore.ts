import { create } from "zustand";
import * as taskService from "../services/taskService";
import type { Task, TaskDraft } from "../types/task";

const STORAGE_KEY = "taskpulse.tasks";

type LoadStatus = "idle" | "loading" | "ready" | "error";

type TaskState = {
  tasks: Task[];
  status: LoadStatus;
  error: string | null;
  /** True when the list on screen came from this browser, not the original JSON file. */
  savedLocally: boolean;
  loadTasks: () => Promise<void>;
  addTask: (draft: TaskDraft) => Promise<Task>;
  updateTask: (id: number, draft: TaskDraft) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  resetToFile: () => Promise<void>;
};

function readSavedTasks(): Task[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return taskService.parseTasks(parsed);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function writeSavedTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    throw new Error("Could not save tasks in this browser.");
  }
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  status: "idle",
  error: null,
  savedLocally: false,

  loadTasks: async () => {
    const current = get().status;
    if (current === "loading" || current === "ready") return;

    set({ status: "loading", error: null });
    try {
      const fromFile = await taskService.fetchTasks();
      const saved = readSavedTasks();
      if (saved) {
        set({ tasks: saved, status: "ready", savedLocally: true });
      } else {
        set({ tasks: fromFile, status: "ready", savedLocally: false });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not load tasks.";
      set({ status: "error", error: message });
    }
  },

  addTask: async (draft) => {
    const created = await taskService.createTask(draft);
    const tasks = [created, ...get().tasks];
    writeSavedTasks(tasks);
    set({ tasks, savedLocally: true });
    return created;
  },

  updateTask: async (id, draft) => {
    const existing = get().tasks.find((task) => task.id === id);
    if (!existing) {
      throw new Error("That task could not be found.");
    }
    const updated = await taskService.updateTask({ ...draft, id });
    const tasks = get().tasks.map((task) => (task.id === id ? updated : task));
    writeSavedTasks(tasks);
    set({ tasks, savedLocally: true });
  },

  deleteTask: async (id) => {
    const existing = get().tasks.find((task) => task.id === id);
    if (!existing) {
      throw new Error("That task could not be found.");
    }
    await taskService.deleteTask(id);
    const tasks = get().tasks.filter((task) => task.id !== id);
    writeSavedTasks(tasks);
    set({ tasks, savedLocally: true });
  },

  resetToFile: async () => {
    const fromFile = await taskService.fetchTasks();
    localStorage.removeItem(STORAGE_KEY);
    set({ tasks: fromFile, status: "ready", savedLocally: false, error: null });
  },
}));
