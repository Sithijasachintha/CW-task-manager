import { useId, useState, type FormEvent } from "react";
import { PRIORITIES, STATUSES } from "../types/task";
import type { TaskDraft } from "../types/task";
import { useDirtyFields } from "../hooks/useDirtyFields";
import {
  emptyTaskForm,
  hasErrors,
  toTaskDraft,
  validateTask,
  type TaskFormValues,
} from "../utils/validateTask";
import FieldError from "./FieldError";

type TaskFormProps = {
  initialValues?: TaskFormValues;
  submitLabel: string;
  allowPastDue: boolean;
  formError?: string | null;
  onSubmit: (draft: TaskDraft) => Promise<void>;
  onCancel?: () => void;
};

const FIELDS = ["title", "description", "dueDate", "priority", "status", "category"] as const;

function TaskForm({
  initialValues = emptyTaskForm,
  submitLabel,
  allowPastDue,
  formError,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const baseId = useId();
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const { markDirty, markAllDirty, visibleError } = useDirtyFields();
  const errors = validateTask(values, { allowPastDue });
  const isValid = !hasErrors(errors);

  function updateField(field: keyof TaskFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    markDirty(field);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markAllDirty([...FIELDS]);
    if (!isValid || submitting) return;
    const draft = toTaskDraft(values);
    if (!draft) return;

    setSubmitting(true);
    try {
      await onSubmit(draft);
    } finally {
      setSubmitting(false);
    }
  }

  const titleError = visibleError("title", errors.title);
  const descriptionError = visibleError("description", errors.description);
  const dueError = visibleError("dueDate", errors.dueDate);
  const priorityError = visibleError("priority", errors.priority);
  const statusError = visibleError("status", errors.status);
  const categoryError = visibleError("category", errors.category);

  return (
    <form className="panel form-card" onSubmit={handleSubmit} noValidate>
      <p className="helper-text">All fields are required. The save button stays off until every field is valid.</p>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <div className="form-field">
        <label htmlFor={`${baseId}-title`}>Title</label>
        <input
          id={`${baseId}-title`}
          value={values.title}
          onChange={(event) => updateField("title", event.target.value)}
          onBlur={() => markDirty("title")}
          aria-invalid={titleError ? true : undefined}
          aria-describedby={titleError ? `${baseId}-title-error` : undefined}
        />
        <FieldError id={`${baseId}-title-error`} message={titleError} />
      </div>

      <div className="form-field">
        <label htmlFor={`${baseId}-description`}>Description</label>
        <textarea
          id={`${baseId}-description`}
          rows={4}
          value={values.description}
          onChange={(event) => updateField("description", event.target.value)}
          onBlur={() => markDirty("description")}
          aria-invalid={descriptionError ? true : undefined}
          aria-describedby={descriptionError ? `${baseId}-description-error` : undefined}
        />
        <FieldError id={`${baseId}-description-error`} message={descriptionError} />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${baseId}-due`}>Due date</label>
          <input
            id={`${baseId}-due`}
            type="date"
            value={values.dueDate}
            onChange={(event) => updateField("dueDate", event.target.value)}
            onBlur={() => markDirty("dueDate")}
            aria-invalid={dueError ? true : undefined}
            aria-describedby={dueError ? `${baseId}-due-error` : undefined}
          />
          <FieldError id={`${baseId}-due-error`} message={dueError} />
        </div>

        <div className="form-field">
          <label htmlFor={`${baseId}-priority`}>Priority</label>
          <select
            id={`${baseId}-priority`}
            value={values.priority}
            onChange={(event) => updateField("priority", event.target.value)}
            onBlur={() => markDirty("priority")}
            aria-invalid={priorityError ? true : undefined}
            aria-describedby={priorityError ? `${baseId}-priority-error` : undefined}
          >
            <option value="">Choose a priority</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-priority-error`} message={priorityError} />
        </div>

        <div className="form-field">
          <label htmlFor={`${baseId}-status`}>Status</label>
          <select
            id={`${baseId}-status`}
            value={values.status}
            onChange={(event) => updateField("status", event.target.value)}
            onBlur={() => markDirty("status")}
            aria-invalid={statusError ? true : undefined}
            aria-describedby={statusError ? `${baseId}-status-error` : undefined}
          >
            <option value="">Choose a status</option>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <FieldError id={`${baseId}-status-error`} message={statusError} />
        </div>

        <div className="form-field">
          <label htmlFor={`${baseId}-category`}>Category</label>
          <input
            id={`${baseId}-category`}
            value={values.category}
            onChange={(event) => updateField("category", event.target.value)}
            onBlur={() => markDirty("category")}
            aria-invalid={categoryError ? true : undefined}
            aria-describedby={categoryError ? `${baseId}-category-error` : undefined}
          />
          <FieldError id={`${baseId}-category-error`} message={categoryError} />
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="ghost-btn" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="primary-btn" disabled={!isValid || submitting}>
          {submitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
