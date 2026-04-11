export interface AuthSession {
  userId: string;
  token: string;
}

export async function getSession(): Promise<AuthSession | null> {
  // Placeholder seam for Better Auth or similar provider.
  return {
    userId: "cust-01",
    token: "mock-session-token",
  };
}
