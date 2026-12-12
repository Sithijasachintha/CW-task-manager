import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import FieldError from "../components/FieldError";
import { useDirtyFields } from "../hooks/useDirtyFields";
import { usePageTitle } from "../hooks/usePageTitle";
import { DEMO_PASSWORD, DEMO_USERNAME } from "../services/authService";
import { isSessionValid, useAuthStore } from "../store/useAuthStore";
import { hasErrors } from "../utils/validateTask";
import { validateLogin, type LoginValues } from "../utils/validateLogin";
import "./Login.css";

function readMessage(state: unknown): string | undefined {
  if (typeof state !== "object" || state === null || !("message" in state)) return undefined;
  return typeof state.message === "string" ? state.message : undefined;
}

function readFrom(state: unknown): string {
  if (typeof state !== "object" || state === null || !("from" in state)) return "/";
  const from = state.from;
  if (typeof from !== "string" || !from.startsWith("/") || from.startsWith("//")) return "/";
  return from;
}

function Login() {
  usePageTitle("Sign in");
  const navigate = useNavigate();
  const location = useLocation();
  const locationState: unknown = location.state;
  const token = useAuthStore((state) => state.token);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const notice = useAuthStore((state) => state.notice);
  const login = useAuthStore((state) => state.login);
  const [values, setValues] = useState<LoginValues>({ username: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { markDirty, markAllDirty, visibleError } = useDirtyFields();

  if (isSessionValid(token, expiresAt)) {
    return <Navigate to="/" replace />;
  }

  const errors = validateLogin(values);
  const valid = !hasErrors(errors);
  const banner = notice ?? readMessage(locationState);
  const usernameError = visibleError("username", errors.username);
  const passwordError = visibleError("password", errors.password);

  function updateField(field: keyof LoginValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    markDirty(field);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markAllDirty(["username", "password"]);
    if (!valid || submitting) return;

    setSubmitting(true);
    setFormError(null);
    try {
      await login(values.username, values.password);
      navigate(readFrom(locationState), { replace: true });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="standalone">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <p className="logo">TaskPulse</p>
        <h1>Sign in</h1>
        <p className="login-intro">A simulated sign-in for the coursework. No real account is created.</p>

        {banner && <p className="info-banner">{banner}</p>}
        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        <aside className="demo-box">
          <p>
            <strong>Demo account.</strong> This is not a real password.
          </p>
          <p>Username: {DEMO_USERNAME}</p>
          <p>Password: {DEMO_PASSWORD}</p>
        </aside>

        <div className="form-field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            value={values.username}
            onChange={(event) => updateField("username", event.target.value)}
            onBlur={() => markDirty("username")}
            autoComplete="username"
            aria-invalid={usernameError ? true : undefined}
            aria-describedby={usernameError ? "username-error" : undefined}
          />
          <FieldError id="username-error" message={usernameError} />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={values.password}
            onChange={(event) => updateField("password", event.target.value)}
            onBlur={() => markDirty("password")}
            autoComplete="current-password"
            aria-invalid={passwordError ? true : undefined}
            aria-describedby={passwordError ? "password-error" : undefined}
          />
          <FieldError id="password-error" message={passwordError} />
        </div>

        <button type="submit" className="primary-btn" disabled={!valid || submitting}>
          {submitting ? "Signing in…" : "Sign in"}
        </button>
        <p className="helper-text">
          The token lives in sessionStorage and expires after one hour. Logout clears it.
        </p>
      </form>
    </main>
  );
}

export default Login;
