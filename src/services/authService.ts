import type { AuthSession } from "../types/auth";
import { simulatedDelay } from "./delay";

/** Published demo login. This is not a real password and must not be reused anywhere else. */
export const DEMO_USERNAME = "student";
export const DEMO_PASSWORD = "taskpulse";

const TOKEN_LIFETIME_MS = 60 * 60 * 1000;

export async function loginRequest(username: string, password: string): Promise<AuthSession> {
  await simulatedDelay();

  const name = username.trim().toLowerCase();
  // The password is checked in memory and is not stored.
  if (name !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error("Those details do not match the demo account.");
  }

  const expiresAt = Date.now() + TOKEN_LIFETIME_MS;
  const token = `demo.${btoa(name)}.${expiresAt}`;
  return { token, username: name, expiresAt };
}
