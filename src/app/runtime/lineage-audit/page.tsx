async function getLineageVerification() {

  const response = await fetch(
    "http://localhost:3000/api/lineage/verify",
    {
      cache: "no-store"
    }
  );

  return response.json();
}

export default async function RuntimeLineageAuditPage() {

  const verification =
    await getLineageVerification();

  const result = verification.result;

  return (
    <main className="min-h-screen bg-black text-white p-8">

      <div className="mx-auto max-w-6xl">

        <div className="mb-6 border border-zinc-900 bg-zinc-950 p-6 rounded-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
            Runtime Lineage Audit
          </div>

          <h1 className="text-4xl font-semibold mb-4">
            Cross-record lineage survivability visibility.
          </h1>

          <p className="text-zinc-400 max-w-3xl">
            KBOS lineage recomputation exposes whether
            runtime continuity remains reconstructable,
            attributable, and challengeable across replay,
            review, integrity, and operational history.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-8">

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs text-zinc-500 uppercase mb-2">
              Verification Status
            </div>

            <div className="text-2xl font-semibold">
              {
                result.verified
                  ? "LINEAGE VERIFIED"
                  : "LINEAGE PARTIAL"
              }
            </div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs text-zinc-500 uppercase mb-2">
              Broken Records
            </div>

            <div className="text-2xl font-semibold">
              {result.broken_count}
            </div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs text-zinc-500 uppercase mb-2">
              Total Records
            </div>

            <div className="text-2xl font-semibold">
              {result.total_records}
            </div>
          </div>

        </div>

        <div className="space-y-4">

          {result.broken_records.map(
            (record: any) => (
              <div
                key={record.event_id}
                className="border border-amber-900 bg-zinc-950 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-4">

                  <div>
                    <div className="text-sm text-zinc-500 uppercase">
                      Runtime Event
                    </div>

                    <div className="font-mono text-sm">
                      {record.event_id}
                    </div>
                  </div>

                  <div className="rounded-full border border-amber-700 px-3 py-1 text-xs text-amber-400">
                    {record.integrity_state}
                  </div>

                </div>

                <div className="grid gap-4 md:grid-cols-3 text-sm">

                  <div>
                    <div className="text-zinc-500 mb-1">
                      Trace
                    </div>

                    <div className="font-mono">
                      {record.trace_id ?? "NONE"}
                    </div>
                  </div>

                  <div>
                    <div className="text-zinc-500 mb-1">
                      Lineage
                    </div>

                    <div className="font-mono">
                      {record.lineage_id ?? "NONE"}
                    </div>
                  </div>

                  <div>
                    <div className="text-zinc-500 mb-1">
                      Attribution
                    </div>

                    <div className="font-mono">
                      {
                        record.appended_by_operator_id
                        ?? "UNATTRIBUTED"
                      }
                    </div>
                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </main>
  );
}
