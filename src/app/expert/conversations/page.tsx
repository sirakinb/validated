import { prisma } from "@/lib/prisma";
import { expertReply } from "@/lib/actions";

export default async function ExpertConversationsPage() {
  const conversations = await prisma.conversation.findMany({
    include: { messages: { orderBy: { createdAt: "asc" } }, user: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Chat inbox
        </p>
        <h1 className="mt-3 text-3xl text-ink">
          Respond to validation questions
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Provide expert guidance and document your reasoning.
        </p>
      </div>

      <div className="space-y-6">
        {conversations.length === 0 ? (
          <div className="rounded-3xl border border-ink/10 bg-paper p-6 text-sm text-ink-soft">
            No conversations yet.
          </div>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl text-ink">{conversation.subject}</h3>
                  <p className="text-xs text-ink/50">
                    Requested by {conversation.user.name ?? "Client"} ·{" "}
                    {conversation.createdAt.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {conversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`rounded-2xl border border-ink/10 px-4 py-3 text-sm ${
                      message.sender === "EXPERT"
                        ? "bg-ink text-paper"
                        : "bg-sand/70 text-ink"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="mt-2 text-xs opacity-70">
                      {message.sender === "EXPERT" ? "Expert" : "User"} ·{" "}
                      {message.createdAt.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              <form action={expertReply} className="mt-4 flex flex-col gap-3">
                <input type="hidden" name="conversationId" value={conversation.id} />
                <textarea
                  name="message"
                  rows={3}
                  required
                  placeholder="Add expert guidance..."
                  className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-ink px-6 py-2 text-sm font-semibold text-paper transition hover:shadow-md md:w-fit"
                >
                  Send expert response
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
