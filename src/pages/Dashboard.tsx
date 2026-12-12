import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import TaskDataGate from "../components/TaskDataGate";
import TaskList from "../components/TaskList";
import { usePageTitle } from "../hooks/usePageTitle";
import { useSettingsStore } from "../store/useSettingsStore";
import { useTaskStore } from "../store/useTaskStore";

function Dashboard() {
  usePageTitle("Dashboard");
  const tasks = useTaskStore((state) => state.tasks);
  const displayName = useSettingsStore((state) => state.displayName);

  const pending = tasks.filter((task) => task.status === "Pending").length;
  const inProgress = tasks.filter((task) => task.status === "In Progress").length;
  const completed = tasks.filter((task) => task.status === "Completed").length;
  const openTasks = tasks.filter((task) => task.status !== "Completed");
  const source = openTasks.length > 0 ? openTasks : tasks;
  const recent = [...source].sort((left, right) => left.dueDate.localeCompare(right.dueDate)).slice(0, 5);

  return (
    <TaskDataGate>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${displayName}. Here's your task overview.`}
        action={
          <Link className="add-task-btn" to="/tasks/new">
            + Add Task
          </Link>
        }
      />

      <section className="stats-container" aria-label="Task summary">
        <StatCard title="Total Tasks" count={tasks.length} color="#1d4ed8" />
        <StatCard title="Pending Tasks" count={pending} color="#b45309" />
        <StatCard title="In Progress" count={inProgress} color="#6d28d9" />
        <StatCard title="Completed" count={completed} color="#15803d" />
      </section>

      <TaskList
        tasks={recent}
        heading="Recent Tasks"
        emptyTitle="No tasks yet"
        emptyMessage="Add a task to start planning your week."
      />
    </TaskDataGate>
  );
}

export default Dashboard;
