import { useState, type FormEvent } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import FieldError from "../components/FieldError";
import PageHeader from "../components/PageHeader";
import { useDirtyFields } from "../hooks/useDirtyFields";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { useAuthStore } from "../store/useAuthStore";
import { useSettingsStore } from "../store/useSettingsStore";
import { useTaskStore } from "../store/useTaskStore";
import { validateDisplayName } from "../utils/validateSettings";
import "./Settings.css";

function formatExpiry(expiresAt: number | null): string {
  if (expiresAt === null) return "No active session";
  return new Date(expiresAt).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function tokenPreview(token: string | null): string {
  if (!token) return "None";
  return `${token.slice(0, 12)}…`;
}

function SettingsPage() {
  usePageTitle("Settings");
  const displayName = useSettingsStore((state) => state.displayName);
  const setDisplayName = useSettingsStore((state) => state.setDisplayName);
  const token = useAuthStore((state) => state.token);
  const username = useAuthStore((state) => state.username);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const resetToFile = useTaskStore((state) => state.resetToFile);
  const { showToast } = useToast();
  const { markDirty, visibleError } = useDirtyFields();
  const [name, setName] = useState(displayName);
  const [confirming, setConfirming] = useState(false);
  const [resetting, setResetting] = useState(false);

  const nameError = visibleError("displayName", validateDisplayName(name));
  const nameInvalid = Boolean(validateDisplayName(name));

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markDirty("displayName");
    if (nameInvalid) return;
    setDisplayName(name);
    showToast("Display name saved.");
  }

  async function handleReset() {
    setResetting(true);
    try {
      await resetToFile();
      showToast("Original tasks restored.");
      setConfirming(false);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Could not restore tasks.", "error");
    } finally {
      setResetting(false);
    }
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Display name, saved tasks and how sign-in works." />

      <form className="panel settings-block" onSubmit={handleSave} noValidate>
        <h2>Display name</h2>
        <div className="form-field">
          <label htmlFor="display-name">Name shown on the dashboard</label>
          <input
            id="display-name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              markDirty("displayName");
            }}
            onBlur={() => markDirty("displayName")}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? "display-name-error" : undefined}
            autoComplete="name"
          />
          <FieldError id="display-name-error" message={nameError} />
        </div>
        <button type="submit" className="primary-btn" disabled={nameInvalid}>
          Save name
        </button>
      </form>

      <section className="panel settings-block">
        <h2>Saved tasks</h2>
        <p>
          Edits are kept in localStorage on this browser. They are not sent to a server and they do not
          change public/data/tasks.json. Use the button below to drop the saved copy and load the file again.
        </p>
        <button type="button" className="danger-btn" onClick={() => setConfirming(true)}>
          Restore original tasks
        </button>
      </section>

      <section className="panel settings-block">
        <h2>Sign-in</h2>
        <dl className="session-list">
          <div>
            <dt>Username</dt>
            <dd>{username ?? "Not signed in"}</dd>
          </div>
          <div>
            <dt>Token preview</dt>
            <dd>{tokenPreview(token)}</dd>
          </div>
          <div>
            <dt>Expires</dt>
            <dd>{formatExpiry(expiresAt)}</dd>
          </div>
        </dl>
        <p>
          The token is fake and is stored in sessionStorage, which any script on this page can read. A real
          app would keep the session in an HttpOnly cookie so page scripts cannot see it. The expiry is also
          checked only in the browser, so it is not real protection. The demo password is published in the
          source on purpose. Logout in the menu clears the token and returns you to the sign-in page.
        </p>
      </section>

      {confirming && (
        <ConfirmDialog
          title="Restore the original tasks?"
          message="Tasks you added, edited or deleted in this browser will be replaced by the JSON file."
          confirmLabel="Restore"
          busy={resetting}
          onConfirm={() => {
            void handleReset();
          }}
          onCancel={() => {
            if (!resetting) setConfirming(false);
          }}
        />
      )}
    </>
  );
}

export default SettingsPage;
