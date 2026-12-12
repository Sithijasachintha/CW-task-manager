import type { ReactNode } from "react";
import { useTaskStore } from "../store/useTaskStore";
import ErrorState from "./ErrorState";
import LoadingState from "./LoadingState";

type TaskDataGateProps = {
  children: ReactNode;
};

function TaskDataGate({ children }: TaskDataGateProps) {
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);
  const loadTasks = useTaskStore((state) => state.loadTasks);

  if (status === "idle" || status === "loading") {
    return <LoadingState message="Loading tasks…" />;
  }

  if (status === "error") {
    return (
      <ErrorState
        message={error ?? "Could not load tasks."}
        onRetry={() => {
          void loadTasks();
        }}
      />
    );
  }

  return children;
}

export default TaskDataGate;
