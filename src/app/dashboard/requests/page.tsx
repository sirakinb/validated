import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { submitValidationRequest } from "@/lib/actions";

export default async function RequestsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const [requests, experts] = await Promise.all([
    prisma.validationRequest.findMany({
      where: { userId },
      include: { feedbacks: true, signOff: true, expert: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.expertProfile.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Sign-off requests
        </p>
        <h1 className="mt-3 text-3xl text-ink">
          Submit AI output for expert approval
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Get documented validation with improvement guidance and approval notes.
        </p>
        <form action={submitValidationRequest} className="mt-6 grid gap-4">
          <input
            name="title"
            required
            placeholder="Request title (e.g., Vendor contract summary)"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <textarea
            name="context"
            required
            rows={3}
            placeholder="Context for the expert (audience, constraints, risks)"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <textarea
            name="aiOutput"
            required
            rows={4}
            placeholder="Paste the AI-generated output"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <select
            name="expertId"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          >
            <option value="">Assign any available expert</option>
            {experts.map((expert) => (
              <option key={expert.id} value={expert.userId}>
                {expert.user.name ?? "Expert"} — {expert.specialties}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md md:w-fit"
          >
            Submit for sign-off
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {requests.length === 0 ? (
          <div className="rounded-3xl border border-ink/10 bg-paper p-6 text-sm text-ink-soft">
            No sign-off requests yet. Submit one above.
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
                    Submitted {request.createdAt.toLocaleString()}
                  </p>
                </div>
                <span className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink">
                  {request.status.replaceAll("_", " ")}
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{request.context}</p>
              {request.expert ? (
                <p className="mt-2 text-xs text-ink/50">
                  Assigned to: {request.expert.name ?? "Expert reviewer"}
                </p>
              ) : null}
              {request.signOff ? (
                <div className="mt-4 rounded-2xl border border-ink/10 bg-sand/70 p-4 text-sm text-ink-soft">
                  <p className="text-ink font-semibold">Approved</p>
                  <p className="mt-2">{request.signOff.summary}</p>
                  <p className="mt-2 text-xs text-ink/50">
                    Signed off {request.signOff.approvedAt.toLocaleString()}
                  </p>
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
