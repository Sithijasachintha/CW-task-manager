import { isPriority, isStatus, type Priority, type Task, type TaskStatus } from "../types/task";

export type StatusFilter = "All" | TaskStatus;
export type PriorityFilter = "All" | Priority;
export type SortKey = "dueDate" | "title" | "priority";

export type TaskFilterState = {
  search: string;
  status: StatusFilter;
  priority: PriorityFilter;
  sort: SortKey;
};

export function toStatusFilter(value: string): StatusFilter {
  if (value === "All") return "All";
  if (isStatus(value)) return value;
  return "All";
}

export function toPriorityFilter(value: string): PriorityFilter {
  if (value === "All") return "All";
  if (isPriority(value)) return value;
  return "All";
}

export function toSortKey(value: string): SortKey {
  if (value === "dueDate" || value === "title" || value === "priority") return value;
  return "dueDate";
}

const PRIORITY_RANK: Record<Priority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export function filterAndSortTasks(tasks: Task[], filters: TaskFilterState): Task[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    const matchesQuery =
      query.length === 0 ||
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query);
    const matchesStatus = filters.status === "All" || task.status === filters.status;
    const matchesPriority = filters.priority === "All" || task.priority === filters.priority;
    return matchesQuery && matchesStatus && matchesPriority;
  });

  const sorted = [...filtered];
  sorted.sort((left, right) => {
    if (filters.sort === "title") {
      return left.title.localeCompare(right.title);
    }
    if (filters.sort === "priority") {
      const byPriority = PRIORITY_RANK[left.priority] - PRIORITY_RANK[right.priority];
      if (byPriority !== 0) return byPriority;
    }
    return left.dueDate.localeCompare(right.dueDate);
  });

  return sorted;
}
