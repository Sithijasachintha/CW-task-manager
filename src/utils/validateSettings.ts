export function validateDisplayName(name: string): string | undefined {
  const trimmed = name.trim();
  if (!trimmed) return "Display name is required.";
  if (trimmed.length < 2) return "Display name must be at least 2 characters.";
  if (trimmed.length > 40) return "Display name must be 40 characters or fewer.";
  if (!/[A-Za-z]/.test(trimmed)) return "Display name must include a letter.";
  return undefined;
}
