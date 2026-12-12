import type { TaskStatus } from "../types/task";
import "./StatusBadge.css";

type StatusBadgeProps = {
  status: TaskStatus;
};

function StatusBadge({ status }: StatusBadgeProps) {
  const tone = status.toLowerCase().replace(" ", "-");
  return <span className={`status-badge status-${tone}`}>{status}</span>;
}

export default StatusBadge;
