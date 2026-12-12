import { useState } from "react";

/** Tracks which fields the user has touched, so errors appear after input rather than on first paint. */
export function useDirtyFields() {
  const [dirty, setDirty] = useState<Record<string, boolean>>({});

  function markDirty(field: string) {
    setDirty((current) => {
      if (current[field]) return current;
      return { ...current, [field]: true };
    });
  }

  function markAllDirty(fields: string[]) {
    setDirty((current) => {
      const next = { ...current };
      for (const field of fields) next[field] = true;
      return next;
    });
  }

  function visibleError(field: string, message: string | undefined) {
    if (!dirty[field]) return undefined;
    return message;
  }

  return { markDirty, markAllDirty, visibleError };
}
