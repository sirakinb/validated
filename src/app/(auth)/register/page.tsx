import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";

async function registerUser(formData: FormData) {
  "use server";

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!name || !email || password.length < 8) {
    return;
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return;
  }

  const hashedPassword = await hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      hashedPassword,
    },
  });

  redirect("/signin");
}

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-4xl items-center px-6 py-20">
      <div className="grid w-full gap-10 rounded-[32px] border border-ink/10 bg-paper/80 p-10 shadow-lg md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
            Get started
          </p>
          <h1 className="text-3xl text-ink">Create your Validated account</h1>
          <p className="text-sm text-ink-soft">
            Set up your profile to start chatting with experts, booking calls,
            and collecting sign-off.
          </p>
          <div className="rounded-3xl border border-ink/10 bg-sand/70 p-5 text-sm text-ink-soft">
            <p className="text-ink">
              “We use Validated to make sure AI deliverables pass human scrutiny
              before clients see them.”
            </p>
            <p className="mt-3 text-xs text-ink/50">
              — Head of Delivery, AI Studio
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <form action={registerUser} className="flex w-full flex-col gap-4">
            <label className="text-sm font-semibold text-ink">
              Full name
              <input
                type="text"
                name="name"
                required
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
              />
            </label>
            <label className="text-sm font-semibold text-ink">
              Work email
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
                minLength={8}
                className="mt-2 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md"
            >
              Create account
            </button>
          </form>
          <p className="text-sm text-ink/60">
            Already have an account?{" "}
            <Link href="/signin" className="font-semibold text-ink">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
