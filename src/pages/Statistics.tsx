import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import TaskDataGate from "../components/TaskDataGate";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTaskStore } from "../store/useTaskStore";
import { PRIORITIES, STATUSES } from "../types/task";
import { todayISO } from "../utils/dates";
import "./Statistics.css";

type BarRow = {
  label: string;
  count: number;
};

function BarList({ rows }: { rows: BarRow[] }) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  return (
    <ul className="bar-list">
      {rows.map((row) => {
        const percent = total === 0 ? 0 : Math.round((row.count / total) * 100);
        return (
          <li key={row.label}>
            <div className="bar-label">
              <span>{row.label}</span>
              <span>
                {row.count} ({percent}%)
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${percent}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function StatisticsPage() {
  usePageTitle("Statistics");
  const tasks = useTaskStore((state) => state.tasks);
  const today = todayISO();
  const overdue = tasks.filter((task) => task.status !== "Completed" && task.dueDate < today).length;

  const statusRows = STATUSES.map((status) => ({
    label: status,
    count: tasks.filter((task) => task.status === status).length,
  }));
  const priorityRows = PRIORITIES.map((priority) => ({
    label: priority,
    count: tasks.filter((task) => task.priority === priority).length,
  }));

  const categoryCounts = new Map<string, number>();
  for (const task of tasks) {
    categoryCounts.set(task.category, (categoryCounts.get(task.category) ?? 0) + 1);
  }
  const categoryRows = [...categoryCounts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((left, right) => right.count - left.count);

  return (
    <TaskDataGate>
      <PageHeader title="Statistics" subtitle="A simple breakdown of the tasks in this browser." />

      <section className="stats-container" aria-label="Task totals">
        <StatCard title="Total Tasks" count={tasks.length} color="#1d4ed8" />
        <StatCard title="Pending" count={statusRows[0]?.count ?? 0} color="#b45309" />
        <StatCard title="In Progress" count={statusRows[1]?.count ?? 0} color="#6d28d9" />
        <StatCard title="Overdue" count={overdue} color="#b91c1c" />
      </section>

      <div className="panel-grid">
        <section className="panel">
          <h2>By status</h2>
          <BarList rows={statusRows} />
        </section>
        <section className="panel">
          <h2>By priority</h2>
          <BarList rows={priorityRows} />
        </section>
        <section className="panel">
          <h2>By category</h2>
          {categoryRows.length === 0 ? (
            <p>No tasks to group yet.</p>
          ) : (
            <BarList rows={categoryRows} />
          )}
        </section>
      </div>
    </TaskDataGate>
  );
}

export default StatisticsPage;
