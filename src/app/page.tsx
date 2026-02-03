import Link from "next/link";

const focusAreas = [
  "Contract review and redlines",
  "Security test validation",
  "Policy, compliance, and risk checks",
  "Technical analysis and QA sign-off",
];

const signals = [
  {
    title: "Human accountability",
    copy: "Every validation is owned by a named expert. We track decisions, rationale, and version history.",
  },
  {
    title: "Evidence-based feedback",
    copy: "Experts annotate AI output, flag blind spots, and provide clear next actions.",
  },
  {
    title: "Audit-ready trail",
    copy: "Exportable validation records and sign-off receipts for clients and regulators.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 md:flex-row md:items-center md:py-28">
        <div className="flex-1 space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            AI Expert Validation Platform
          </p>
          <h1 className="text-4xl leading-tight text-ink md:text-6xl">
            Move fast with AI. Ship safely with expert sign-off.
          </h1>
          <p className="max-w-xl text-lg text-ink-soft">
            Validated connects your AI-generated work to vetted domain experts.
            Get rapid checks in chat, schedule deeper reviews, and collect formal
            sign-off to de-risk critical decisions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/register"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-sm transition hover:shadow-lg"
            >
              Start a validation
            </Link>
            <Link
              href="/signin"
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-ink/40"
            >
              I already have an account
            </Link>
          </div>
          <div className="grid gap-3 rounded-3xl border border-ink/10 bg-paper/80 p-6 text-sm text-ink/70 md:grid-cols-2">
            {focusAreas.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <div className="rounded-[36px] border border-ink/10 bg-gradient-to-br from-sand via-paper to-accent-soft p-8 shadow-lg">
            <div className="space-y-6 rounded-3xl bg-paper/80 p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                  Live validation
                </p>
                <h3 className="text-2xl text-ink">AI output → Expert review</h3>
              </div>
              <div className="space-y-4 text-sm text-ink-soft">
                <div className="rounded-2xl border border-ink/10 bg-paper p-4">
                  <p className="text-ink">
                    “Does this clause expose us to unlimited liability?”
                  </p>
                  <p className="mt-2 text-xs text-ink/50">User</p>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-ink text-paper p-4">
                  <p>
                    Risk flagged. Suggest capping liability at fees paid in the
                    past 12 months, plus add mutual indemnity language.
                  </p>
                  <p className="mt-2 text-xs text-paper/60">Expert reviewer</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-ink/50">
                <span>Signed by: Amelia Chen, Legal Ops</span>
                <span>Validated in 3h 18m</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="border-t border-ink/10 bg-paper/60">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 md:grid-cols-3">
          {[
            {
              title: "Ask in chat",
              copy: "Upload AI output, ask a focused question, and receive a fast expert response.",
            },
            {
              title: "Book a review call",
              copy: "Schedule a deep dive with a specialist for complex work or audits.",
            },
            {
              title: "Collect sign-off",
              copy: "Get documented validation, approval notes, and improvement guidance.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-ink/10 bg-paper p-6 shadow-sm"
            >
              <h3 className="text-xl text-ink">{item.title}</h3>
              <p className="mt-3 text-sm text-ink-soft">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="experts" className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Expert network
            </p>
            <h2 className="text-3xl text-ink md:text-4xl">
              Vetted specialists across high-stakes domains.
            </h2>
          </div>
          <Link
            href="/register"
            className="rounded-full border border-ink/20 px-5 py-2 text-sm font-semibold text-ink transition hover:border-ink/40"
          >
            Become an expert
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {["Security", "Legal", "Finance"].map((label) => (
            <div
              key={label}
              className="rounded-3xl border border-ink/10 bg-sand/70 p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-ink/50">
                {label} reviewers
              </p>
              <h3 className="mt-4 text-xl text-ink">On-call in under 4 hours</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Specialists with documented credentials, background checks, and
                prior review history.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="trust" className="border-t border-ink/10 bg-paper/60">
        <div className="mx-auto w-full max-w-6xl px-6 py-20">
          <h2 className="text-3xl text-ink md:text-4xl">
            Built for compliance, built for speed.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {signals.map((signal) => (
              <div
                key={signal.title}
                className="rounded-3xl border border-ink/10 bg-paper p-6"
              >
                <h3 className="text-xl text-ink">{signal.title}</h3>
                <p className="mt-3 text-sm text-ink-soft">{signal.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
