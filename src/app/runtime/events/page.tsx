import {
  getRuntimeEvents,
  verifyRuntimeEventIntegrity
} from "@/lib/runtime/runtimeEventStore";

export default function Page() {

  const events = getRuntimeEvents();

  const verification = verifyRuntimeEventIntegrity();

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl space-y-6">

        <div>
          <div className="mb-3 text-xs uppercase tracking-[0.3em] text-neutral-500">
            Runtime Event Continuity
          </div>

          <h1 className="text-4xl font-semibold">
            Append-only operational runtime history.
          </h1>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6">
          <div className="text-sm text-neutral-400">
            Integrity Verification
          </div>

          <div className="mt-2 text-2xl font-semibold">
            {verification.verified ? "VERIFIED" : "DRIFT_DETECTED"}
          </div>

          <div className="mt-2 text-sm text-neutral-500">
            Failed Events: {verification.failureCount}
          </div>
        </div>

        <div className="space-y-4">
          {events.map((event: any) => (
            <div
              key={event.id}
              className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm uppercase tracking-[0.2em] text-neutral-500">
                  {event.event_type}
                </div>

                <div className="text-xs text-neutral-600">
                  {event.created_at}
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm text-neutral-400">
                <div>
                  Trace: {event.trace_id ?? "NONE"}
                </div>

                <div>
                  Lineage: {event.lineage_id ?? "NONE"}
                </div>

                <div className="break-all">
                  Receipt: {event.receipt_hash}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}