export const PRIORITIES = ["Low", "Medium", "High"] as const;
export type Priority = (typeof PRIORITIES)[number];

export const STATUSES = ["Pending", "In Progress", "Completed"] as const;
export type TaskStatus = (typeof STATUSES)[number];

export type Task = {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: TaskStatus;
  dueDate: string;
  category: string;
};

export type TaskDraft = Omit<Task, "id">;

export function isPriority(value: string): value is Priority {
  return PRIORITIES.some((priority) => priority === value);
}

export function isStatus(value: string): value is TaskStatus {
  return STATUSES.some((status) => status === value);
}
