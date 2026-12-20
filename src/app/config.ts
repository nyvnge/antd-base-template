/**
 * Everything that changes between environments, read once from Vite's env.
 * Copy .env.example to .env.local to override locally.
 */
export const config = {
  appName: import.meta.env.VITE_APP_NAME ?? "Base",
  apiUrl: import.meta.env.VITE_API_URL ?? "/api",
  /**
   * While true, auth and data calls resolve from local mocks, so the template
   * runs with no backend. Set VITE_USE_MOCK_API=false once an API exists.
   */
  useMockApi: (import.meta.env.VITE_USE_MOCK_API ?? "true") === "true",
} as const;

/** Where "/" and a fresh sign-in land. */
export const HOME_PATH = "/dashboard";
