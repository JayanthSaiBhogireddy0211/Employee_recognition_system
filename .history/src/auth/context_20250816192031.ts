// src/auth/context.ts
export type Context = { userId: string | null };

export const makeContext = ({ req }: { req: any }): Context => {
  const raw = (req.headers["x-user-id"] || req.headers["X-User-Id"]) as string | undefined;
  return { userId: raw ? String(raw) : null };
};
