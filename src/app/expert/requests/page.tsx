import { prisma } from "@/lib/prisma";
import { addFeedback, approveRequest } from "@/lib/actions";

export default async function ExpertRequestsPage() {
  const requests = await prisma.validationRequest.findMany({
    include: { user: true, feedbacks: true, signOff: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Sign-off queue
        </p>
        <h1 className="mt-3 text-3xl text-ink">Review and approve requests</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Provide feedback, request changes, and sign off when ready.
        </p>
      </div>

      <div className="space-y-6">
        {requests.length === 0 ? (
          <div className="rounded-3xl border border-ink/10 bg-paper p-6 text-sm text-ink-soft">
            No sign-off requests yet.
          </div>
        ) : (
          requests.map((request) => (
            <div
              key={request.id}
              className="rounded-3xl border border-ink/10 bg-paper p-6"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl text-ink">{request.title}</h3>
                  <p className="text-xs text-ink/50">
                    Submitted by {request.user.name ?? "Client"} ·{" "}
                    {request.createdAt.toLocaleString()}
                  </p>
                </div>
                <span className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink">
                  {request.status.replaceAll("_", " ")}
                </span>
              </div>
              <div className="mt-3 space-y-3 text-sm text-ink-soft">
                <p className="text-ink font-semibold">Context</p>
                <p>{request.context}</p>
                <p className="text-ink font-semibold">AI output</p>
                <p className="whitespace-pre-wrap">{request.aiOutput}</p>
              </div>

              {request.signOff ? (
                <div className="mt-4 rounded-2xl border border-ink/10 bg-sand/70 p-4 text-sm text-ink-soft">
                  <p className="text-ink font-semibold">Signed off</p>
                  <p className="mt-2">{request.signOff.summary}</p>
                  <p className="mt-2 text-xs text-ink/50">
                    Approved {request.signOff.approvedAt.toLocaleString()}
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <form action={addFeedback} className="grid gap-3">
                    <input type="hidden" name="requestId" value={request.id} />
                    <p className="text-sm font-semibold text-ink">Provide feedback</p>
                    <textarea
                      name="content"
                      rows={3}
                      required
                      placeholder="Describe risks, gaps, or needed changes."
                      className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                    />
                    <textarea
                      name="improvementTips"
                      rows={3}
                      required
                      placeholder="Improvement suggestions and next steps."
                      className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                    />
                    <input
                      name="rating"
                      type="number"
                      min={1}
                      max={5}
                      placeholder="Rating (1-5)"
                      className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink/40 md:w-fit"
                    >
                      Submit feedback
                    </button>
                  </form>
                  <form action={approveRequest} className="grid gap-3">
                    <input type="hidden" name="requestId" value={request.id} />
                    <p className="text-sm font-semibold text-ink">Sign-off summary</p>
                    <textarea
                      name="summary"
                      rows={5}
                      required
                      placeholder="Summarize approval conditions and decisions."
                      className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:shadow-md md:w-fit"
                    >
                      Approve request
                    </button>
                  </form>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
