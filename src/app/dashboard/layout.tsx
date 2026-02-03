import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/chat", label: "Chat validations" },
  { href: "/dashboard/bookings", label: "Call bookings" },
  { href: "/dashboard/requests", label: "Sign-off requests" },
  { href: "/dashboard/feedback", label: "Feedback" },
  { href: "/dashboard/profile", label: "Profile" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/signin");
  }

  const items = [...navItems];
  if (session.user.role === "EXPERT") {
    items.push({ href: "/expert", label: "Expert console" });
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row">
      <aside className="w-full rounded-3xl border border-ink/10 bg-paper/80 p-6 lg:w-64 lg:self-start">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Dashboard
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm text-ink/70">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2 transition hover:bg-sand/80 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-ink/10 bg-sand/80 p-4 text-xs text-ink/70">
          <p className="font-semibold text-ink">Need a faster review?</p>
          <p className="mt-2">
            Book an expedited call with an expert reviewer in under 2 hours.
          </p>
        </div>
      </aside>
      <section className="flex-1">{children}</section>
    </main>
  );
}
