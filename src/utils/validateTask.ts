import { isPriority, isStatus, type Task, type TaskDraft } from "../types/task";
import { todayISO } from "./dates";

export type TaskFormValues = {
  title: string;
  description: string;
  priority: string;
  status: string;
  dueDate: string;
  category: string;
};

export type TaskField = keyof TaskFormValues;

export const emptyTaskForm: TaskFormValues = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
  category: "",
};

export function taskToFormValues(task: Task): TaskFormValues {
  return {
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate,
    category: task.category,
  };
}

export function validateTask(
  values: TaskFormValues,
  options: { allowPastDue: boolean },
): Partial<Record<TaskField, string>> {
  const errors: Partial<Record<TaskField, string>> = {};
  const title = values.title.trim();
  const description = values.description.trim();
  const category = values.category.trim();

  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  } else if (title.length > 80) {
    errors.title = "Title must be 80 characters or fewer.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  if (!values.dueDate) {
    errors.dueDate = "Due date is required.";
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate)) {
    errors.dueDate = "Enter a valid due date.";
  } else if (!options.allowPastDue && values.dueDate < todayISO()) {
    errors.dueDate = "Due date cannot be in the past.";
  }

  if (!isPriority(values.priority)) {
    errors.priority = "Choose a priority.";
  }

  if (!isStatus(values.status)) {
    errors.status = "Choose a status.";
  }

  if (!category) {
    errors.category = "Category is required.";
  } else if (category.length < 3) {
    errors.category = "Category must be at least 3 characters.";
  }

  return errors;
}

export function hasErrors(errors: Partial<Record<string, string>>): boolean {
  return Object.keys(errors).length > 0;
}

export function toTaskDraft(values: TaskFormValues): TaskDraft | null {
  if (!isPriority(values.priority) || !isStatus(values.status)) return null;
  return {
    title: values.title.trim(),
    description: values.description.trim(),
    priority: values.priority,
    status: values.status,
    dueDate: values.dueDate,
    category: values.category.trim(),
  };
}
