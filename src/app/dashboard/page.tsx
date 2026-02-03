import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const [conversationCount, bookingCount, requestCount] = await Promise.all([
    prisma.conversation.count({ where: { userId } }),
    prisma.booking.count({ where: { userId } }),
    prisma.validationRequest.count({ where: { userId } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Overview
        </p>
        <h1 className="mt-3 text-3xl text-ink">
          Welcome back{session?.user?.name ? `, ${session.user.name}` : ""}.
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Track your active validations, call bookings, and sign-off requests.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { label: "Chat validations", value: conversationCount },
            { label: "Call bookings", value: bookingCount },
            { label: "Sign-off requests", value: requestCount },
          ].map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-ink/10 bg-sand/70 p-5"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                {card.label}
              </p>
              <p className="mt-2 text-3xl text-ink">{card.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            title: "Start a chat validation",
            copy: "Ask a quick question and get expert feedback.",
            href: "/dashboard/chat",
          },
          {
            title: "Book a review call",
            copy: "Schedule a deeper review with a specialist.",
            href: "/dashboard/bookings",
          },
          {
            title: "Request formal sign-off",
            copy: "Submit AI output for expert approval.",
            href: "/dashboard/requests",
          },
          {
            title: "Review feedback",
            copy: "See improvement tips and action items.",
            href: "/dashboard/feedback",
          },
        ].map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="rounded-3xl border border-ink/10 bg-paper p-6 transition hover:shadow-md"
          >
            <h3 className="text-xl text-ink">{action.title}</h3>
            <p className="mt-2 text-sm text-ink-soft">{action.copy}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
