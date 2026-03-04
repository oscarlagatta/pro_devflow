"use server";

import { signIn } from "@/auth";

export async function signInWithProvider(
  provider: "github" | "google",
  options?: { callbackUrl?: string; redirect?: boolean }
) {
  await signIn(provider, { redirectTo: options?.callbackUrl || "/" });
}
