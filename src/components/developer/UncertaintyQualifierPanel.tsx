"use client";

export default function UncertaintyQualifierPanel() {
  return (
    <div className="rounded-2xl border border-yellow-950 bg-yellow-950/10 p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-yellow-500">
        Uncertainty Visibility
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        Runtime confidence is bounded and challengeable.
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Evidence Completeness
          </div>

          <div className="mt-3 text-yellow-300 text-sm">
            PARTIAL
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Replay Stability
          </div>

          <div className="mt-3 text-red-400 text-sm">
            DRIFT DETECTED
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Human Review
          </div>

          <div className="mt-3 text-neutral-300 text-sm">
            REQUIRED
          </div>
        </div>

      </div>
    </div>
  );
}