type AuditRecord = {
  review_id: string;
  stored_hash: string | null;
  recomputed_hash: string;
  previous_review_hash: string | null;
  expected_previous_hash: string;
  hash_matches: boolean;
  previous_matches: boolean;
  integrity_state: string;
  downstream_affected: boolean;
  chain_position: number | null;
};

async function getAudit() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/integrity/audit`, {
    cache: "no-store"
  });

  return response.json();
}

export default async function RuntimeIntegrityPage() {
  const audit = await getAudit();

  return (
    <main className="min-h-screen bg-black px-8 py-20 text-white">
      <section className="mx-auto max-w-6xl">
        <div className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Runtime Integrity Audit
        </div>

        <h1 className="mt-4 text-5xl font-semibold">
          Live chain recomputation and tamper visibility.
        </h1>

        <p className="mt-6 max-w-3xl text-zinc-400">
          KBOS recomputes persisted review lineage against stored hashes and
          shows integrity drift for human review. Visibility only. No automated
          governance.
        </p>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="text-sm text-zinc-500">
            Audit Status
          </div>

          <div className="mt-3 text-3xl font-semibold">
            {audit.audit_status}
          </div>

          <div className="mt-3 text-sm text-zinc-400">
            {audit.warning}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Integrity State
              </div>
              <div className="mt-2 text-lg">
                {audit.integrity_state}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Records Audited
              </div>
              <div className="mt-2 text-lg">
                {audit.audited_record_count}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Drift Records
              </div>
              <div className="mt-2 text-lg">
                {audit.drift_record_count}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {audit.records.map((record: AuditRecord) => (
            <div
              key={record.review_id}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Review
                  </div>
                  <div className="mt-2 text-xl font-semibold">
                    {record.review_id}
                  </div>
                </div>

                <div className="rounded-full border border-zinc-700 px-4 py-2 text-sm">
                  {record.integrity_state}
                </div>
              </div>

              <div className="mt-6 grid gap-4 text-sm md:grid-cols-2">
                <div>
                  <div className="text-zinc-500">Hash Matches</div>
                  <div>{String(record.hash_matches)}</div>
                </div>

                <div>
                  <div className="text-zinc-500">Previous Link Matches</div>
                  <div>{String(record.previous_matches)}</div>
                </div>

                <div>
                  <div className="text-zinc-500">Stored Hash</div>
                  <div className="break-all text-zinc-300">{record.stored_hash ?? "null"}</div>
                </div>

                <div>
                  <div className="text-zinc-500">Recomputed Hash</div>
                  <div className="break-all text-zinc-300">{record.recomputed_hash}</div>
                </div>

                <div>
                  <div className="text-zinc-500">Expected Previous Hash</div>
                  <div className="break-all text-zinc-300">{record.expected_previous_hash}</div>
                </div>

                <div>
                  <div className="text-zinc-500">Stored Previous Hash</div>
                  <div className="break-all text-zinc-300">{record.previous_review_hash ?? "null"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
