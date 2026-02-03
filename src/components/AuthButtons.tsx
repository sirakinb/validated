"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export function AuthButtons() {
  const { data: session } = useSession();

  if (session?.user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-ink/70 hover:text-ink transition"
        >
          Dashboard
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink hover:border-ink/40 transition"
          type="button"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/register"
        className="text-sm font-semibold text-ink/70 hover:text-ink transition"
      >
        Create account
      </Link>
      <button
        onClick={() => signIn()}
        className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper shadow-sm hover:shadow-md transition"
        type="button"
      >
        Sign in
      </button>
    </div>
  );
}
