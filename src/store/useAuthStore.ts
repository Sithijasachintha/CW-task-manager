import { create } from "zustand";
import { loginRequest } from "../services/authService";
import type { AuthSession } from "../types/auth";

const STORAGE_KEY = "taskpulse.auth";

type AuthState = {
  token: string | null;
  username: string | null;
  expiresAt: number | null;
  notice: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: (notice?: string) => void;
};

function isSession(value: unknown): value is AuthSession {
  if (typeof value !== "object" || value === null) return false;
  if (!("token" in value) || !("username" in value) || !("expiresAt" in value)) return false;
  return (
    typeof value.token === "string" &&
    typeof value.username === "string" &&
    typeof value.expiresAt === "number"
  );
}

function readSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isSession(parsed) || Date.now() > parsed.expiresAt) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

const saved = readSession();

export const useAuthStore = create<AuthState>((set) => ({
  token: saved?.token ?? null,
  username: saved?.username ?? null,
  expiresAt: saved?.expiresAt ?? null,
  notice: null,

  login: async (username, password) => {
    const session = await loginRequest(username, password);
    // sessionStorage is readable by any script on this page. Fine for a fake demo token.
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    set({
      token: session.token,
      username: session.username,
      expiresAt: session.expiresAt,
      notice: null,
    });
  },

  logout: (notice) => {
    sessionStorage.removeItem(STORAGE_KEY);
    set({ token: null, username: null, expiresAt: null, notice: notice ?? null });
  },
}));

export function isSessionValid(token: string | null, expiresAt: number | null): boolean {
  if (!token || expiresAt === null) return false;
  return Date.now() < expiresAt;
}
