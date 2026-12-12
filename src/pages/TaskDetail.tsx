import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import TaskDataGate from "../components/TaskDataGate";
import TaskForm from "../components/TaskForm";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { useTaskStore } from "../store/useTaskStore";
import type { TaskDraft } from "../types/task";
import { formatDisplayDate } from "../utils/dates";
import { taskToFormValues } from "../utils/validateTask";
import "./TaskDetail.css";

function TaskDetailPage() {
  const params = useParams();
  const taskId = Number(params.id);
  const tasks = useTaskStore((state) => state.tasks);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const task = tasks.find((item) => item.id === taskId);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  usePageTitle(task ? task.title : "Task");

  async function handleUpdate(draft: TaskDraft) {
    if (!task) return;
    setFormError(null);
    try {
      await updateTask(task.id, draft);
      showToast("Task updated.");
      setEditing(false);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not update the task.");
    }
  }

  async function handleDelete() {
    if (!task) return;
    setDeleting(true);
    try {
      await deleteTask(task.id);
      showToast("Task deleted.");
      navigate("/tasks");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Could not delete the task.", "error");
      setDeleting(false);
    }
  }

  return (
    <TaskDataGate>
      <Link className="back-link" to="/tasks">
        Back to tasks
      </Link>

      {!task && (
        <>
          <PageHeader title="Task not found" subtitle="That task is not in the current list." />
          <EmptyState
            title="Nothing here"
            message="It may have been deleted in this browser."
            action={
              <Link className="primary-btn" to="/tasks">
                Back to tasks
              </Link>
            }
          />
        </>
      )}

      {task && editing && (
        <>
          <PageHeader title="Edit task" subtitle="The form is filled with the current task." />
          <TaskForm
            key={task.id}
            initialValues={taskToFormValues(task)}
            submitLabel="Save changes"
            allowPastDue
            formError={formError}
            onSubmit={handleUpdate}
            onCancel={() => {
              setFormError(null);
              setEditing(false);
            }}
          />
        </>
      )}

      {task && !editing && (
        <>
          <PageHeader title={task.title} subtitle="Review this task, then edit or delete it." />
          <article className="panel detail-card">
            <div className="detail-top">
              <StatusBadge status={task.status} />
              <p>Due {formatDisplayDate(task.dueDate)}</p>
            </div>
            <p className="detail-description">{task.description}</p>
            <dl className="detail-grid">
              <div>
                <dt>Priority</dt>
                <dd>{task.priority}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{task.status}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{task.category}</dd>
              </div>
            </dl>
            <div className="form-actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() => {
                  setFormError(null);
                  setEditing(true);
                }}
              >
                Edit task
              </button>
              <button type="button" className="danger-btn" onClick={() => setConfirming(true)}>
                Delete task
              </button>
            </div>
          </article>
        </>
      )}

      {confirming && task && (
        <ConfirmDialog
          title="Delete this task?"
          message="This removes the task from this browser. It does not change the original JSON file."
          confirmLabel="Delete"
          busy={deleting}
          onConfirm={() => {
            void handleDelete();
          }}
          onCancel={() => {
            if (!deleting) setConfirming(false);
          }}
        />
      )}
    </TaskDataGate>
  );
}

export default TaskDetailPage;
