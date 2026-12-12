import { useMemo, useState } from "react";
import type { Task } from "../types/task";
import {
  filterAndSortTasks,
  type PriorityFilter,
  type SortKey,
  type StatusFilter,
} from "../utils/taskFilters";

export function useTaskFilters(tasks: Task[]) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("All");
  const [priority, setPriority] = useState<PriorityFilter>("All");
  const [sort, setSort] = useState<SortKey>("dueDate");

  const filtered = useMemo(
    () => filterAndSortTasks(tasks, { search, status, priority, sort }),
    [tasks, search, status, priority, sort],
  );

  return {
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    sort,
    setSort,
    filtered,
  };
}
