import { useId } from "react";
import { Link } from "react-router-dom";
import type { Task } from "../types/task";
import { formatDisplayDate } from "../utils/dates";
import EmptyState from "./EmptyState";
import StatusBadge from "./StatusBadge";
import "./TaskList.css";

type TaskListProps = {
  tasks: Task[];
  heading: string;
  emptyTitle: string;
  emptyMessage: string;
};

function TaskList({ tasks, heading, emptyTitle, emptyMessage }: TaskListProps) {
  const headingId = useId();

  return (
    <section className="task-list" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      {tasks.length === 0 ? (
        <EmptyState title={emptyTitle} message={emptyMessage} />
      ) : (
        <ul className="task-items">
          {tasks.map((task) => (
            <li key={task.id}>
              <Link className="task-item" to={`/tasks/${task.id}`}>
                <div>
                  <h3>{task.title}</h3>
                  <p>
                    {task.category} · Priority: {task.priority} · Due {formatDisplayDate(task.dueDate)}
                  </p>
                </div>
                <StatusBadge status={task.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskList;
