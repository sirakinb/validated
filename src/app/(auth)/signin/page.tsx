import Link from "next/link";
import { SignInForm } from "@/components/SignInForm";

export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-4xl items-center px-6 py-20">
      <div className="grid w-full gap-10 rounded-[32px] border border-ink/10 bg-paper/80 p-10 shadow-lg md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
            Welcome back
          </p>
          <h1 className="text-3xl text-ink">Sign in to Validated</h1>
          <p className="text-sm text-ink-soft">
            Continue your validation requests, schedule calls, and receive
            expert feedback in one place.
          </p>
          <div className="rounded-3xl border border-ink/10 bg-sand/70 p-5 text-sm text-ink-soft">
            <p className="text-ink">
              “Validated keeps our AI risk reviews moving without slowing down
              our teams.”
            </p>
            <p className="mt-3 text-xs text-ink/50">
              — Compliance Lead, Fintech
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <SignInForm />
          <p className="text-sm text-ink/60">
            New here?{" "}
            <Link href="/register" className="font-semibold text-ink">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
