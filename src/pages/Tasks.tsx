import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import TaskDataGate from "../components/TaskDataGate";
import TaskList from "../components/TaskList";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTaskFilters } from "../hooks/useTaskFilters";
import { useTaskStore } from "../store/useTaskStore";
import { PRIORITIES, STATUSES } from "../types/task";
import { toPriorityFilter, toSortKey, toStatusFilter } from "../utils/taskFilters";
import "./Tasks.css";

function TasksPage() {
  usePageTitle("Tasks");
  const tasks = useTaskStore((state) => state.tasks);
  const filters = useTaskFilters(tasks);
  const nothingSaved = tasks.length === 0;

  return (
    <TaskDataGate>
      <PageHeader
        title="Tasks"
        subtitle="Search, filter and open any task."
        action={
          <Link className="add-task-btn" to="/tasks/new">
            + Add Task
          </Link>
        }
      />

      <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
        <div className="form-field">
          <label htmlFor="task-search">Search</label>
          <input
            id="task-search"
            type="search"
            value={filters.search}
            onChange={(event) => filters.setSearch(event.target.value)}
            placeholder="Title, description or category"
          />
        </div>
        <div className="form-field">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={filters.status}
            onChange={(event) => filters.setStatus(toStatusFilter(event.target.value))}
          >
            <option value="All">All statuses</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="priority-filter">Priority</label>
          <select
            id="priority-filter"
            value={filters.priority}
            onChange={(event) => filters.setPriority(toPriorityFilter(event.target.value))}
          >
            <option value="All">All priorities</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="sort-tasks">Sort by</label>
          <select
            id="sort-tasks"
            value={filters.sort}
            onChange={(event) => filters.setSort(toSortKey(event.target.value))}
          >
            <option value="dueDate">Due date</option>
            <option value="priority">Priority</option>
            <option value="title">Title</option>
          </select>
        </div>
      </form>

      <p className="result-count" aria-live="polite">
        Showing {filters.filtered.length} of {tasks.length} tasks
      </p>

      <TaskList
        tasks={filters.filtered}
        heading="All tasks"
        emptyTitle={nothingSaved ? "No tasks yet" : "No matching tasks"}
        emptyMessage={
          nothingSaved
            ? "Add a task and it will show up in this list."
            : "Try a different search or filter."
        }
      />
    </TaskDataGate>
  );
}

export default TasksPage;
