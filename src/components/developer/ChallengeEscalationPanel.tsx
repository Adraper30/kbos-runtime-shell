"use client";

export default function ChallengeEscalationPanel() {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-black p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
        Challenge Escalation
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        Human operators may challenge runtime conclusions.
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Challenge Status
          </div>

          <div className="mt-3 text-yellow-300 text-sm">
            OPEN FOR REVIEW
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Escalation Path
          </div>

          <div className="mt-3 text-neutral-300 text-sm">
            Trace → Evidence → Review → Human Decision
          </div>
        </div>

      </div>

      <div className="mt-6 rounded-xl border border-red-950 bg-red-950/20 p-4">
        <div className="text-sm text-red-300">
          KBOS does not assert autonomous truth authority.
          Human review remains authoritative.
        </div>
      </div>
    </div>
  );
}