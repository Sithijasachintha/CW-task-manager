import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your task overview.</p>
          </div>

          <button className="add-task-btn">
            + Add Task
          </button>
        </header>

        <section className="stats-container">
          <StatCard
            title="Total Tasks"
            count={12}
            color="#2563eb"
          />

          <StatCard
            title="Pending Tasks"
            count={5}
            color="#f59e0b"
          />

          <StatCard
            title="In Progress"
            count={3}
            color="#8b5cf6"
          />

          <StatCard
            title="Completed"
            count={4}
            color="#16a34a"
          />
        </section>

        <TaskList />
      </main>
    </div>
  );
}

export default App;
