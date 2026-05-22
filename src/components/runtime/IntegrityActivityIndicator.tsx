export default function IntegrityActivityIndicator() {

  return (
    <div className="rounded-2xl border border-red-950 bg-red-950/10 p-6">

      <div className="text-xs uppercase tracking-[0.3em] text-red-400">
        Integrity Activity
      </div>

      <h2 className="mt-4 text-2xl font-semibold text-white">
        Replay drift remains visible and challengeable.
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Drift State
          </div>

          <div className="mt-3 text-red-400 text-sm">
            DETECTED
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

        <div className="rounded-xl border border-neutral-900 p-4">
          <div className="text-xs uppercase text-neutral-500">
            Runtime Authority
          </div>

          <div className="mt-3 text-neutral-300 text-sm">
            BOUNDED
          </div>
        </div>

      </div>

    </div>
  );
}