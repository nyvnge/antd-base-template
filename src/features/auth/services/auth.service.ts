import { config } from "@/app/config";
import { http } from "@/shared/api/http";
import type { Session } from "@/shared/auth/session";

export interface SignInCredentials {
  readonly email: string;
  readonly password: string;
}

export const authService = {
  async signIn(credentials: SignInCredentials): Promise<Session> {
    if (config.useMockApi) return mockSignIn(credentials);

    const { data } = await http.post<Session>("/auth/login", credentials);
    return data;
  },

  async signOut(): Promise<void> {
    if (config.useMockApi) return;
    await http.post("/auth/logout");
  },
};

async function mockSignIn({ email }: SignInCredentials): Promise<Session> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const name = email.split("@")[0] || "Demo User";
  return {
    user: {
      id: "mock-user",
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
    },
    accessToken: "mock-token",
    permissions: ["*"],
  };
}
