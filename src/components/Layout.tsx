import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { useLoadTasks } from "../hooks/useLoadTasks";
import LoadingState from "./LoadingState";
import PersistenceNotice from "./PersistenceNotice";
import Sidebar from "./Sidebar";

function Layout() {
  useLoadTasks();

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Sidebar />
      {/* tabIndex lets the skip link move keyboard focus into the page. */}
      <main id="main-content" className="main-content" tabIndex={-1}>
        <PersistenceNotice />
        <Suspense fallback={<LoadingState message="Loading page…" />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

export default Layout;
