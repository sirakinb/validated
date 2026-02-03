import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function FeedbackPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const feedbacks = await prisma.feedback.findMany({
    where: { request: { userId } },
    include: { request: true, author: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Feedback
        </p>
        <h1 className="mt-3 text-3xl text-ink">Expert improvement notes</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Actionable improvements from expert reviewers to strengthen your AI
          deliverables.
        </p>
      </div>
      <div className="space-y-6">
        {feedbacks.length === 0 ? (
          <div className="rounded-3xl border border-ink/10 bg-paper p-6 text-sm text-ink-soft">
            No feedback yet. Submit a sign-off request to receive expert notes.
          </div>
        ) : (
          feedbacks.map((feedback) => (
            <div
              key={feedback.id}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl text-ink">{feedback.request.title}</h3>
                  <p className="text-xs text-ink/50">
                    From {feedback.author.name ?? "Expert reviewer"} ·{" "}
                    {feedback.createdAt.toLocaleString()}
                  </p>
                </div>
                {feedback.rating ? (
                  <span className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink">
                    Rating {feedback.rating}/5
                  </span>
                ) : null}
              </div>
              <div className="mt-4 space-y-2 text-sm text-ink-soft">
                <p className="text-ink font-semibold">Feedback</p>
                <p>{feedback.content}</p>
                <p className="text-ink font-semibold">Improvement tips</p>
                <p>{feedback.improvementTips}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
