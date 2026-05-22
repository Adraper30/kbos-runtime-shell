"use client";

type Props = {
  traceId: string;
};

export default function DeveloperTraceInspector({
  traceId
}: Props) {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-black p-6">
      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
        Developer Trace Inspection
      </div>

      <h2 className="mt-4 text-3xl font-semibold text-white">
        {traceId}
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Reasoning Visibility
          </div>

          <div className="mt-3 text-sm text-neutral-300">
            Human-readable replay reasoning preserved.
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Integrity Drift
          </div>

          <div className="mt-3 text-sm text-red-400">
            Drift visible and challengeable.
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Authority Posture
          </div>

          <div className="mt-3 text-sm text-neutral-300">
            Human-review centered. No automated truth authority.
          </div>
        </div>

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Replay Continuity
          </div>

          <div className="mt-3 text-sm text-neutral-300">
            Replay lineage remains challenge-linked and inspectable.
          </div>
        </div>

      </div>
    </div>
  );
}