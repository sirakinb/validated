import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createConversation, sendMessage } from "@/lib/actions";

export default async function ChatPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const conversations = await prisma.conversation.findMany({
    where: { userId },
    include: { messages: { orderBy: { createdAt: "asc" } } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Chat validations
        </p>
        <h1 className="mt-3 text-3xl text-ink">Ask an expert a quick question</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Share AI output and get immediate validation guidance.
        </p>
        <form action={createConversation} className="mt-6 grid gap-4">
          <input
            name="subject"
            required
            placeholder="Subject (e.g., Contract clause risk)"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Paste the AI output or question..."
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md md:w-fit"
          >
            Start validation chat
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {conversations.length === 0 ? (
          <div className="rounded-3xl border border-ink/10 bg-paper p-6 text-sm text-ink-soft">
            No conversations yet. Start your first validation chat above.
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
                    Started {conversation.createdAt.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {conversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`rounded-2xl border border-ink/10 px-4 py-3 text-sm ${
                      message.sender === "USER"
                        ? "bg-sand/70 text-ink"
                        : "bg-ink text-paper"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="mt-2 text-xs opacity-70">
                      {message.sender === "USER" ? "You" : "Expert"} ·{" "}
                      {message.createdAt.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
              <form action={sendMessage} className="mt-4 flex flex-col gap-3">
                <input type="hidden" name="conversationId" value={conversation.id} />
                <textarea
                  name="message"
                  rows={3}
                  required
                  placeholder="Add a follow-up question..."
                  className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-full border border-ink/20 px-6 py-2 text-sm font-semibold text-ink transition hover:border-ink/40 md:w-fit"
                >
                  Send follow-up
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
