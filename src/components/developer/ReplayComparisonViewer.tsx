"use client";

export default function ReplayComparisonViewer() {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-black p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
        Replay Comparison
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-emerald-950 bg-emerald-950/20 p-4">
          <div className="text-xs uppercase text-emerald-400">
            Expected Replay
          </div>

          <div className="mt-3 text-sm text-emerald-300">
            VERIFIED
          </div>
        </div>

        <div className="rounded-xl border border-red-950 bg-red-950/20 p-4">
          <div className="text-xs uppercase text-red-400">
            Current Replay
          </div>

          <div className="mt-3 text-sm text-red-300">
            DRIFT_DETECTED
          </div>
        </div>

      </div>
    </div>
  );
}