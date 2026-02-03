"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setIsLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-4"
    >
      <label className="text-sm font-semibold text-ink">
        Email
        <input
          type="email"
          name="email"
          required
          className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
        />
      </label>
      <label className="text-sm font-semibold text-ink">
        Password
        <input
          type="password"
          name="password"
          required
          className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
        />
      </label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isLoading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
