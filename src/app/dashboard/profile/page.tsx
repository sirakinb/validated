import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { becomeExpert } from "@/lib/actions";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  const profile = await prisma.user.findUnique({
    where: { id: userId },
    include: { expertProfile: true },
  });

  if (!profile) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink/10 bg-paper p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
          Profile
        </p>
        <h1 className="mt-3 text-3xl text-ink">Account details</h1>
        <div className="mt-6 grid gap-4 text-sm text-ink-soft md:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-sand/70 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
              Name
            </p>
            <p className="mt-2 text-ink">{profile.name}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-sand/70 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
              Email
            </p>
            <p className="mt-2 text-ink">{profile.email}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-sand/70 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
              Role
            </p>
            <p className="mt-2 text-ink">{profile.role}</p>
          </div>
        </div>
      </div>

      {profile.role === "EXPERT" && profile.expertProfile ? (
        <div className="rounded-3xl border border-ink/10 bg-paper p-6">
          <h2 className="text-xl text-ink">Expert profile</h2>
          <p className="mt-2 text-sm text-ink-soft">{profile.expertProfile.bio}</p>
          <div className="mt-4 grid gap-3 text-sm text-ink-soft md:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-sand/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                Specialties
              </p>
              <p className="mt-2 text-ink">{profile.expertProfile.specialties}</p>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-sand/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
                Hourly rate
              </p>
              <p className="mt-2 text-ink">${profile.expertProfile.hourlyRate}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-ink/10 bg-paper p-6">
          <h2 className="text-xl text-ink">Become an expert reviewer</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Expand your profile and receive validation requests from teams using
            AI in critical workflows.
          </p>
          <form action={becomeExpert} className="mt-4 grid gap-4">
            <textarea
              name="bio"
              rows={3}
              required
              placeholder="Short bio"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            />
            <input
              name="specialties"
              required
              placeholder="Specialties (e.g., SOC2, contract law)"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            />
            <input
              name="hourlyRate"
              type="number"
              min={50}
              required
              placeholder="Hourly rate"
              className="w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink focus:border-ink/40 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-md md:w-fit"
            >
              Submit expert profile
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
