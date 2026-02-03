import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function ExpertPage() {
  const [conversationCount, requestCount] = await Promise.all([
    prisma.conversation.count(),
    prisma.validationRequest.count({ where: { status: "SUBMITTED" } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Expert overview
        </p>
        <h1 className="mt-3 text-3xl text-ink">Review queue at a glance</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Respond to chat validations and issue formal sign-off.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            { label: "Open chats", value: conversationCount },
            { label: "Pending sign-off", value: requestCount },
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
            title: "Respond to chat validations",
            copy: "Review new questions and reply with guidance.",
            href: "/expert/conversations",
          },
          {
            title: "Complete sign-off requests",
            copy: "Provide feedback and approve requests.",
            href: "/expert/requests",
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
