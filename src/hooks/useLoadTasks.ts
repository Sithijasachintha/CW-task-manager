import { useEffect } from "react";
import { useTaskStore } from "../store/useTaskStore";

export function useLoadTasks() {
  const loadTasks = useTaskStore((state) => state.loadTasks);

  useEffect(() => {
    void loadTasks();
  }, [loadTasks]);
}
