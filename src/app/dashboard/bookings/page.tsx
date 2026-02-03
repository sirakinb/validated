import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { bookCall } from "@/lib/actions";

export default async function BookingsPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const [bookings, experts] = await Promise.all([
    prisma.booking.findMany({
      where: { userId },
      include: { expert: true },
      orderBy: { scheduledFor: "asc" },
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
          Call bookings
        </p>
        <h1 className="mt-3 text-3xl text-ink">Book a deeper expert review</h1>
        <p className="mt-2 text-sm text-ink-soft">
          Schedule a call for complex AI work that needs live collaboration.
        </p>
        <form action={bookCall} className="mt-6 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="topic"
              required
              placeholder="Topic (e.g., Security pen test summary)"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            />
            <input
              type="datetime-local"
              name="scheduledFor"
              required
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            />
          </div>
          <textarea
            name="description"
            required
            rows={4}
            placeholder="What should the expert review during the call?"
            className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <select
              name="durationMins"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            >
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>60 minutes</option>
            </select>
            <select
              name="expertId"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            >
              <option value="">Any available expert</option>
              {experts.map((expert) => (
                <option key={expert.id} value={expert.userId}>
                  {expert.user.name ?? "Expert"} — {expert.specialties}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md md:w-fit"
          >
            Request call
          </button>
        </form>
      </div>

      <div className="rounded-3xl border border-ink/10 bg-paper p-6">
        <h2 className="text-xl text-ink">Upcoming calls</h2>
        <div className="mt-4 space-y-4 text-sm text-ink-soft">
          {bookings.length === 0 ? (
            <p>No bookings yet. Schedule one above.</p>
          ) : (
            bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-ink/10 bg-sand/70 p-4"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-ink font-semibold">{booking.topic}</p>
                    <p className="text-xs text-ink/50">
                      {booking.scheduledFor.toLocaleString()} · {booking.durationMins} mins
                    </p>
                  </div>
                  <span className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink">
                    {booking.status.replaceAll("_", " ")}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ink/60">{booking.description}</p>
                {booking.expert ? (
                  <p className="mt-2 text-xs text-ink/50">
                    Assigned expert: {booking.expert.name ?? "Expert reviewer"}
                  </p>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
