import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import { isSessionValid, useAuthStore } from "../store/useAuthStore";

function NotFound() {
  usePageTitle("Page not found");
  const token = useAuthStore((state) => state.token);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const signedIn = isSessionValid(token, expiresAt);

  return (
    <main className="standalone">
      <div className="login-card">
        <p className="logo">TaskPulse</p>
        <h1>Page not found</h1>
        <p className="login-intro">That address is not part of TaskPulse.</p>
        <Link className="primary-btn" to={signedIn ? "/" : "/login"}>
          {signedIn ? "Back to dashboard" : "Go to sign in"}
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
