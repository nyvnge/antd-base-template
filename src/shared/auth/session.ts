import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SessionUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
}

export interface Session {
  readonly user: SessionUser;
  readonly accessToken: string;
  readonly permissions: readonly string[];
}

interface SessionState {
  readonly session: Session | null;
  readonly setSession: (session: Session) => void;
  readonly clearSession: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
    }),
    { name: "app:session" },
  ),
);

export function can(session: Session | null, permission?: string): boolean {
  if (!session) return false;
  if (!permission) return true;
  return (
    session.permissions.includes("*") ||
    session.permissions.includes(permission)
  );
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
