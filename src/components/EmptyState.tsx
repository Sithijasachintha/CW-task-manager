import type { ReactNode } from "react";
import "./EmptyState.css";

type EmptyStateProps = {
  title: string;
  message: string;
  action?: ReactNode;
};

function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <p className="empty-title">{title}</p>
      <p>{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
