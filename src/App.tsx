import { lazy } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import ToastProvider from "./components/ToastProvider";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import "./App.css";
import "./styles/controls.css";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const TasksPage = lazy(() => import("./pages/Tasks"));
const TaskCreatePage = lazy(() => import("./pages/TaskCreate"));
const TaskDetailPage = lazy(() => import("./pages/TaskDetail"));
const CalendarPage = lazy(() => import("./pages/Calendar"));
const StatisticsPage = lazy(() => import("./pages/Statistics"));
const SettingsPage = lazy(() => import("./pages/Settings"));

function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/tasks/new" element={<TaskCreatePage />} />
                <Route path="/tasks/:id" element={<TaskDetailPage />} />
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/statistics" element={<StatisticsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ToastProvider>
      </ErrorBoundary>
    </HashRouter>
  );
}

export default App;
