import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <h1>Welcome to TaskPulse!</h1>
        <p>Organize your tasks. Manage your day.</p>
      </main>
    </div>
  );
}

export default App;
