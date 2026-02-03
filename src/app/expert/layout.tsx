import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

const navItems = [
  { href: "/expert", label: "Overview" },
  { href: "/expert/conversations", label: "Chat inbox" },
  { href: "/expert/requests", label: "Sign-off queue" },
];

export default async function ExpertLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/signin");
  }

  if (session.user.role !== "EXPERT") {
    redirect("/dashboard/profile");
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 lg:flex-row">
      <aside className="w-full rounded-3xl border border-ink/10 bg-paper/80 p-6 lg:w-64 lg:self-start">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Expert console
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm text-ink/70">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-3 py-2 transition hover:bg-sand/80 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </aside>
      <section className="flex-1">{children}</section>
    </main>
  );
}
