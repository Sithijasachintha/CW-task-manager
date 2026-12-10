import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <Dashboard />
      <main className="main-content">
        <h1>Welcome to TaskPulse!</h1>
        <p>Organize your tasks. Manage your day.</p>
      </main>
    </div>
  );
}

export default App;
