import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import TaskDataGate from "../components/TaskDataGate";
import TaskForm from "../components/TaskForm";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { useTaskStore } from "../store/useTaskStore";
import type { TaskDraft } from "../types/task";

function TaskCreatePage() {
  usePageTitle("Add task");
  const navigate = useNavigate();
  const addTask = useTaskStore((state) => state.addTask);
  const { showToast } = useToast();
  const [formError, setFormError] = useState<string | null>(null);

  async function handleCreate(draft: TaskDraft) {
    setFormError(null);
    try {
      const created = await addTask(draft);
      showToast("Task added.");
      navigate(`/tasks/${created.id}`);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not add the task.");
    }
  }

  return (
    <TaskDataGate>
      <Link className="back-link" to="/tasks">
        Back to tasks
      </Link>
      <PageHeader
        title="Add task"
        subtitle="New tasks are stored in this browser only."
      />
      <TaskForm
        submitLabel="Add task"
        allowPastDue={false}
        formError={formError}
        onSubmit={handleCreate}
        onCancel={() => navigate("/tasks")}
      />
    </TaskDataGate>
  );
}

export default TaskCreatePage;
